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
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const review_entity_1 = require("./entities/review.entity");
const place_entity_1 = require("../places/entities/place.entity");
const booking_entity_1 = require("../bookings/entities/booking.entity");
const enums_1 = require("../../common/enums");
let ReviewsService = class ReviewsService {
    constructor(reviewsRepo, placesRepo, bookingsRepo) {
        this.reviewsRepo = reviewsRepo;
        this.placesRepo = placesRepo;
        this.bookingsRepo = bookingsRepo;
    }
    async create(dto, userId) {
        const existing = await this.reviewsRepo.findOne({
            where: { userId, placeId: dto.placeId },
        });
        if (existing) {
            throw new common_1.ConflictException('Siz bu joyga allaqachon sharh qoldirgansiz');
        }
        const verifiedBooking = await this.bookingsRepo.findOne({
            where: [
                { userId, placeId: dto.placeId, status: enums_1.BookingStatus.COMPLETED },
                { userId, placeId: dto.placeId, status: enums_1.BookingStatus.CHECKED_IN },
            ],
        });
        const review = this.reviewsRepo.create({
            ...dto,
            userId,
            isVerifiedVisit: !!verifiedBooking,
        });
        const saved = await this.reviewsRepo.save(review);
        await this.recalculatePlaceRating(dto.placeId);
        return saved;
    }
    async findForPlace(placeId, page = 1, limit = 10) {
        const [items, total] = await this.reviewsRepo.findAndCount({
            where: { placeId, isVisible: true },
            relations: ['user'],
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return { items, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
    }
    async remove(id, userId) {
        const review = await this.reviewsRepo.findOne({ where: { id } });
        if (!review)
            throw new common_1.NotFoundException('Sharh topilmadi');
        if (review.userId !== userId) {
            throw new common_1.ForbiddenException('Bu sharh sizga tegishli emas');
        }
        const placeId = review.placeId;
        await this.reviewsRepo.remove(review);
        await this.recalculatePlaceRating(placeId);
        return { success: true };
    }
    async reply(reviewId, dto, ownerId) {
        const review = await this.reviewsRepo.findOne({
            where: { id: reviewId },
            relations: ['place'],
        });
        if (!review)
            throw new common_1.NotFoundException('Sharh topilmadi');
        if (review.place.ownerId !== ownerId) {
            throw new common_1.ForbiddenException("Faqat joy egasi sharhga javob bera oladi");
        }
        review.ownerReply = dto.reply;
        return this.reviewsRepo.save(review);
    }
    async markHelpful(id) {
        await this.reviewsRepo.increment({ id }, 'helpfulCount', 1);
        return { success: true };
    }
    async recalculatePlaceRating(placeId) {
        const result = await this.reviewsRepo
            .createQueryBuilder('review')
            .select('AVG(review.rating)', 'avg')
            .addSelect('COUNT(review.id)', 'count')
            .where('review.placeId = :placeId', { placeId })
            .andWhere('review.isVisible = true')
            .getRawOne();
        const avg = result?.avg ? parseFloat(result.avg) : 0;
        const count = result?.count ? parseInt(result.count, 10) : 0;
        await this.placesRepo.update(placeId, {
            averageRating: Math.round(avg * 100) / 100,
            reviewsCount: count,
        });
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __param(1, (0, typeorm_1.InjectRepository)(place_entity_1.Place)),
    __param(2, (0, typeorm_1.InjectRepository)(booking_entity_1.Booking)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map