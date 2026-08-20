import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { QueryEventsDto } from './dto/query-events.dto';
import { EventStatus } from '@app/common/enums';

@Injectable()
export class EventsService {
  constructor(@InjectRepository(Event) private eventsRepo: Repository<Event>) {}

  async create(dto: CreateEventDto) {
    const event = this.eventsRepo.create({
      ...dto,
      startsAt: new Date(dto.startsAt),
      endsAt: dto.endsAt ? new Date(dto.endsAt) : undefined,
      status: EventStatus.UPCOMING,
    });
    return this.eventsRepo.save(event);
  }

  /**
   * Talabda aniq soʻralgan: "Qoraqalpogʻistondagi hamma Gitlar, konsertlar
   * va qiziqarli bazimlar" - regionCode='karakalpakstan' bilan filtrlash mumkin.
   */
  async findAll(query: QueryEventsDto) {
    const page = query.page || 1;
    const limit = query.limit || 20;

    const qb = this.eventsRepo
      .createQueryBuilder('event')
      .leftJoinAndSelect('event.region', 'region')
      .orderBy('event.startsAt', 'ASC');

    if (query.search) {
      qb.andWhere(`(event.title::text ILIKE :search OR event.venue_name ILIKE :search)`, {
        search: `%${query.search}%`,
      });
    }
    if (query.type) qb.andWhere('event.type = :type', { type: query.type });
    if (query.status) qb.andWhere('event.status = :status', { status: query.status });
    if (query.regionId) qb.andWhere('event.regionId = :regionId', { regionId: query.regionId });
    if (query.regionCode) qb.andWhere('region.code = :regionCode', { regionCode: query.regionCode });

    const total = await qb.getCount();
    const items = await qb
      .skip((page - 1) * limit)
      .take(limit)
      .getMany();

    return { items, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async findOne(id: string) {
    const event = await this.eventsRepo.findOne({
      where: { id },
      relations: ['region', 'relatedPlaces'],
    });
    if (!event) throw new NotFoundException('Tadbir topilmadi');
    return event;
  }

  async markInterested(id: string) {
    await this.eventsRepo.increment({ id }, 'interestedCount', 1);
    return { success: true };
  }

  async findUpcoming(limit = 10) {
    return this.eventsRepo.find({
      where: { status: EventStatus.UPCOMING },
      relations: ['region'],
      order: { startsAt: 'ASC' },
      take: limit,
    });
  }
}
