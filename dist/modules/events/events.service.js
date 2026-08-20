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
exports.EventsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const event_entity_1 = require("./entities/event.entity");
const enums_1 = require("../../common/enums");
let EventsService = class EventsService {
    constructor(eventsRepo) {
        this.eventsRepo = eventsRepo;
    }
    async create(dto) {
        const event = this.eventsRepo.create({
            ...dto,
            startsAt: new Date(dto.startsAt),
            endsAt: dto.endsAt ? new Date(dto.endsAt) : undefined,
            status: enums_1.EventStatus.UPCOMING,
        });
        return this.eventsRepo.save(event);
    }
    async findAll(query) {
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
        if (query.type)
            qb.andWhere('event.type = :type', { type: query.type });
        if (query.status)
            qb.andWhere('event.status = :status', { status: query.status });
        if (query.regionId)
            qb.andWhere('event.regionId = :regionId', { regionId: query.regionId });
        if (query.regionCode)
            qb.andWhere('region.code = :regionCode', { regionCode: query.regionCode });
        const total = await qb.getCount();
        const items = await qb
            .skip((page - 1) * limit)
            .take(limit)
            .getMany();
        return { items, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
    }
    async findOne(id) {
        const event = await this.eventsRepo.findOne({
            where: { id },
            relations: ['region', 'relatedPlaces'],
        });
        if (!event)
            throw new common_1.NotFoundException('Tadbir topilmadi');
        return event;
    }
    async markInterested(id) {
        await this.eventsRepo.increment({ id }, 'interestedCount', 1);
        return { success: true };
    }
    async findUpcoming(limit = 10) {
        return this.eventsRepo.find({
            where: { status: enums_1.EventStatus.UPCOMING },
            relations: ['region'],
            order: { startsAt: 'ASC' },
            take: limit,
        });
    }
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(event_entity_1.Event)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EventsService);
//# sourceMappingURL=events.service.js.map