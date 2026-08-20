import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Place } from './entities/place.entity';
import { CreatePlaceDto } from './dto/create-place.dto';
import { UpdatePlaceDto } from './dto/update-place.dto';
import { QueryPlacesDto } from './dto/query-places.dto';
import { PlaceStatus } from '@app/common/enums';

@Injectable()
export class PlacesService {
  constructor(
    @InjectRepository(Place) private placesRepo: Repository<Place>,
    private eventEmitter: EventEmitter2,
  ) {}

  async create(dto: CreatePlaceDto, ownerId?: string) {
    const place = this.placesRepo.create({
      ...dto,
      ownerId,
      status: PlaceStatus.PENDING_REVIEW, // moderatorga tekshirish uchun boradi
    });
    const saved = await this.placesRepo.save(place);
    // QrCodesModule shu eventni tinglab, avtomatik QR-kod generatsiya qiladi
    // (to'g'ridan-to'g'ri bog'liqlikdan qochish uchun event-based yondashuv)
    this.eventEmitter.emit('place.created', { placeId: saved.id, regionId: saved.regionId });
    return saved;
  }

  /**
   * Asosiy qidiruv/filtr endpointi. Geo-radius berilsa Haversine formula
   * bilan masofa hisoblanadi va SQL darajasida filtrlanadi (unumdorlik uchun).
   */
  async findAll(query: QueryPlacesDto) {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const skip = (page - 1) * limit;

    const qb: SelectQueryBuilder<Place> = this.placesRepo
      .createQueryBuilder('place')
      .leftJoinAndSelect('place.category', 'category')
      .leftJoinAndSelect('place.region', 'region')
      .where('place.status = :status', { status: PlaceStatus.PUBLISHED });

    if (query.search) {
      // JSONB matn qidiruvi - barcha til varianlari boʻyicha
      qb.andWhere(
        `(place.name::text ILIKE :search OR place.short_description::text ILIKE :search OR place.address ILIKE :search)`,
        { search: `%${query.search}%` },
      );
    }

    if (query.type) {
      qb.andWhere('category.type = :type', { type: query.type });
    }

    if (query.regionId) {
      qb.andWhere('place.regionId = :regionId', { regionId: query.regionId });
    }

    if (query.priceLevel) {
      qb.andWhere('place.priceLevel = :priceLevel', { priceLevel: query.priceLevel });
    }

    if (query.has3DModel) {
      qb.andWhere('place.has3DModel = true');
    }

    if (query.hasBooking) {
      qb.andWhere('place.hasBooking = true');
    }

    // Geo-radius qidiruv (Haversine formula, PostGIS boʻlmasa ham ishlaydi)
    let hasDistance = false;
    if (query.lat != null && query.lng != null) {
      hasDistance = true;
      const radius = query.radiusKm || 5;
      qb.addSelect(
        `(
          6371 * acos(
            cos(radians(:userLat)) * cos(radians(place.latitude)) *
            cos(radians(place.longitude) - radians(:userLng)) +
            sin(radians(:userLat)) * sin(radians(place.latitude))
          )
        )`,
        'distance_km',
      )
        .setParameter('userLat', query.lat)
        .setParameter('userLng', query.lng)
        .having('distance_km <= :radius', { radius });
    }

    // Saralash
    switch (query.sortBy) {
      case 'distance':
        if (hasDistance) qb.orderBy('distance_km', 'ASC');
        else qb.orderBy('place.averageRating', 'DESC');
        break;
      case 'newest':
        qb.orderBy('place.createdAt', 'DESC');
        break;
      case 'popular':
        qb.orderBy('place.viewsCount', 'DESC');
        break;
      case 'rating':
      default:
        qb.orderBy('place.averageRating', 'DESC').addOrderBy('place.reviewsCount', 'DESC');
    }

    const total = await qb.getCount();
    qb.skip(skip).take(limit);

    const { entities, raw } = await qb.getRawAndEntities();
    const items = entities.map((place, idx) => ({
      ...place,
      distanceKm: hasDistance ? Number(parseFloat(raw[idx]?.distance_km).toFixed(2)) : undefined,
    }));

    return {
      items,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findOne(id: string) {
    const place = await this.placesRepo.findOne({
      where: { id },
      relations: ['category', 'region', 'models3d', 'qrCode'],
    });
    if (!place) throw new NotFoundException('Joy topilmadi');
    // ko'rishlar sonini oshiramiz (fire-and-forget)
    this.placesRepo.increment({ id }, 'viewsCount', 1).catch(() => undefined);
    return place;
  }

  async findFeatured(limit = 8) {
    return this.placesRepo.find({
      where: { status: PlaceStatus.PUBLISHED, isFeatured: true },
      relations: ['category', 'region'],
      order: { averageRating: 'DESC' },
      take: limit,
    });
  }

  async findNearby(placeId: string, limit = 6) {
    const place = await this.findOne(placeId);
    const qb = this.placesRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.category', 'category')
      .where('p.status = :status', { status: PlaceStatus.PUBLISHED })
      .andWhere('p.id != :id', { id: placeId })
      .addSelect(
        `(
          6371 * acos(
            cos(radians(:lat)) * cos(radians(p.latitude)) *
            cos(radians(p.longitude) - radians(:lng)) +
            sin(radians(:lat)) * sin(radians(p.latitude))
          )
        )`,
        'distance_km',
      )
      .setParameter('lat', place.latitude)
      .setParameter('lng', place.longitude)
      .orderBy('distance_km', 'ASC')
      .limit(limit);

    return qb.getMany();
  }

  async update(id: string, dto: UpdatePlaceDto) {
    const place = await this.findOne(id);
    Object.assign(place, dto);
    return this.placesRepo.save(place);
  }

  async remove(id: string) {
    const place = await this.findOne(id);
    await this.placesRepo.softDelete(id);
    return { success: true };
  }

  async recalculateRating(placeId: string, newAverage: number, newCount: number) {
    await this.placesRepo.update(placeId, {
      averageRating: newAverage,
      reviewsCount: newCount,
    });
  }
}
