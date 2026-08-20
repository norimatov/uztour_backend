"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlacesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const event_emitter_1 = require("@nestjs/event-emitter");
const place_entity_1 = require("./entities/place.entity");
const enums_1 = require("../../common/enums");
let PlacesService = class PlacesService {
    constructor(placesRepo, eventEmitter) {
        this.placesRepo = placesRepo;
        this.eventEmitter = eventEmitter;
    }
    async create(dto, ownerId) {
        const place = this.placesRepo.create({
            ...dto,
            ownerId,
            status: enums_1.PlaceStatus.PENDING_REVIEW,
        });
        const saved = await this.placesRepo.save(place);
        this.eventEmitter.emit('place.created', { placeId: saved.id, regionId: saved.regionId });
        return saved;
    }
    async findAll(query) {
        const page = query.page || 1;
        const limit = query.limit || 20;
        const skip = (page - 1) * limit;
        const qb = this.placesRepo
            .createQueryBuilder('place')
            .leftJoinAndSelect('place.category', 'category')
            .leftJoinAndSelect('place.region', 'region')
            .where('place.status = :status', { status: enums_1.PlaceStatus.PUBLISHED });
        if (query.search) {
            qb.andWhere(`(place.name::text ILIKE :search OR place.short_description::text ILIKE :search OR place.address ILIKE :search)`, { search: `%${query.search}%` });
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
        let hasDistance = false;
        if (query.lat != null && query.lng != null) {
            hasDistance = true;
            const radius = query.radiusKm || 5;
            qb.addSelect(`(
          6371 * acos(
            cos(radians(:userLat)) * cos(radians(place.latitude)) *
            cos(radians(place.longitude) - radians(:userLng)) +
            sin(radians(:userLat)) * sin(radians(place.latitude))
          )
        )`, 'distance_km')
                .setParameter('userLat', query.lat)
                .setParameter('userLng', query.lng)
                .having('distance_km <= :radius', { radius });
        }
        switch (query.sortBy) {
            case 'distance':
                if (hasDistance)
                    qb.orderBy('distance_km', 'ASC');
                else
                    qb.orderBy('place.averageRating', 'DESC');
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
    async findOne(id) {
        const place = await this.placesRepo.findOne({
            where: { id },
            relations: ['category', 'region', 'models3d', 'qrCode'],
        });
        if (!place)
            throw new common_1.NotFoundException('Joy topilmadi');
        this.placesRepo.increment({ id }, 'viewsCount', 1).catch(() => undefined);
        return place;
    }
    async findFeatured(limit = 8) {
        return this.placesRepo.find({
            where: { status: enums_1.PlaceStatus.PUBLISHED, isFeatured: true },
            relations: ['category', 'region'],
            order: { averageRating: 'DESC' },
            take: limit,
        });
    }
    async findNearby(placeId, limit = 6) {
        const place = await this.findOne(placeId);
        const qb = this.placesRepo
            .createQueryBuilder('p')
            .leftJoinAndSelect('p.category', 'category')
            .where('p.status = :status', { status: enums_1.PlaceStatus.PUBLISHED })
            .andWhere('p.id != :id', { id: placeId })
            .addSelect(`(
          6371 * acos(
            cos(radians(:lat)) * cos(radians(p.latitude)) *
            cos(radians(p.longitude) - radians(:lng)) +
            sin(radians(:lat)) * sin(radians(p.latitude))
          )
        )`, 'distance_km')
            .setParameter('lat', place.latitude)
            .setParameter('lng', place.longitude)
            .orderBy('distance_km', 'ASC')
            .limit(limit);
        return qb.getMany();
    }
    async update(id, dto) {
        const place = await this.findOne(id);
        Object.assign(place, dto);
        return this.placesRepo.save(place);
    }
    async remove(id) {
        const place = await this.findOne(id);
        await this.placesRepo.softDelete(id);
        return { success: true };
    }
    async recalculateRating(placeId, newAverage, newCount) {
        await this.placesRepo.update(placeId, {
            averageRating: newAverage,
            reviewsCount: newCount,
        });
    }
};
exports.PlacesService = PlacesService;
exports.PlacesService = PlacesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(place_entity_1.Place)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        event_emitter_1.EventEmitter2])
], PlacesService);
//# sourceMappingURL=places.service.js.map