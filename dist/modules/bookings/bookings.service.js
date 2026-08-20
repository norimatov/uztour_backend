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
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const uuid_1 = require("uuid");
const booking_entity_1 = require("./entities/booking.entity");
const place_entity_1 = require("../places/entities/place.entity");
const enums_1 = require("../../common/enums");
let BookingsService = class BookingsService {
    constructor(bookingsRepo, placesRepo) {
        this.bookingsRepo = bookingsRepo;
        this.placesRepo = placesRepo;
    }
    async create(dto, userId) {
        const place = await this.placesRepo.findOne({ where: { id: dto.placeId } });
        if (!place)
            throw new common_1.NotFoundException('Joy topilmadi');
        if (!place.hasBooking) {
            throw new common_1.BadRequestException('Bu joy uchun oldindan bron qilish yoqilmagan');
        }
        const confirmationCode = `UZT-${(0, uuid_1.v4)().slice(0, 8).toUpperCase()}`;
        const booking = this.bookingsRepo.create({
            ...dto,
            userId,
            confirmationCode,
            scheduledFor: new Date(dto.scheduledFor),
            scheduledUntil: dto.scheduledUntil ? new Date(dto.scheduledUntil) : undefined,
            status: enums_1.BookingStatus.PENDING,
        });
        return this.bookingsRepo.save(booking);
    }
    async findMine(userId) {
        return this.bookingsRepo.find({
            where: { userId },
            relations: ['place', 'place.category'],
            order: { scheduledFor: 'DESC' },
        });
    }
    async findOne(id, userId) {
        const booking = await this.bookingsRepo.findOne({
            where: { id },
            relations: ['place', 'user'],
        });
        if (!booking)
            throw new common_1.NotFoundException('Bron topilmadi');
        if (booking.userId !== userId) {
            throw new common_1.BadRequestException('Bu bron sizga tegishli emas');
        }
        return booking;
    }
    async findByConfirmationCode(code) {
        const booking = await this.bookingsRepo.findOne({
            where: { confirmationCode: code },
            relations: ['place', 'user'],
        });
        if (!booking)
            throw new common_1.NotFoundException('Bron topilmadi');
        return booking;
    }
    async cancel(id, userId, reason) {
        const booking = await this.findOne(id, userId);
        if ([enums_1.BookingStatus.COMPLETED, enums_1.BookingStatus.CANCELLED].includes(booking.status)) {
            throw new common_1.BadRequestException('Bu bronni bekor qilib boʻlmaydi');
        }
        booking.status = enums_1.BookingStatus.CANCELLED;
        booking.cancelledAt = new Date();
        booking.cancellationReason = reason;
        return this.bookingsRepo.save(booking);
    }
    async checkIn(confirmationCode) {
        const booking = await this.findByConfirmationCode(confirmationCode);
        if (booking.status !== enums_1.BookingStatus.CONFIRMED && booking.status !== enums_1.BookingStatus.PENDING) {
            throw new common_1.BadRequestException('Bu bron check-in uchun mos holatda emas');
        }
        booking.status = enums_1.BookingStatus.CHECKED_IN;
        booking.checkedInAt = new Date();
        return this.bookingsRepo.save(booking);
    }
    async findForPlace(placeId, ownerId) {
        const place = await this.placesRepo.findOne({ where: { id: placeId } });
        if (!place)
            throw new common_1.NotFoundException('Joy topilmadi');
        if (place.ownerId !== ownerId) {
            throw new common_1.BadRequestException('Bu joy sizga tegishli emas');
        }
        return this.bookingsRepo.find({
            where: { placeId },
            relations: ['user'],
            order: { scheduledFor: 'ASC' },
        });
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(booking_entity_1.Booking)),
    __param(1, (0, typeorm_1.InjectRepository)(place_entity_1.Place)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map