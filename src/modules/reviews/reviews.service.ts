import {
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { Place } from '@app/modules/places/entities/place.entity';
import { Booking } from '@app/modules/bookings/entities/booking.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReplyReviewDto } from './dto/reply-review.dto';
import { BookingStatus } from '@app/common/enums';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review) private reviewsRepo: Repository<Review>,
    @InjectRepository(Place) private placesRepo: Repository<Place>,
    @InjectRepository(Booking) private bookingsRepo: Repository<Booking>,
  ) {}

  async create(dto: CreateReviewDto, userId: string) {
    const existing = await this.reviewsRepo.findOne({
      where: { userId, placeId: dto.placeId },
    });
    if (existing) {
      throw new ConflictException('Siz bu joyga allaqachon sharh qoldirgansiz');
    }

    // Agar foydalanuvchi shu joyga tugallangan/check-in qilingan bronga ega boʻlsa,
    // sharh "tasdiqlangan tashrif" belgisi bilan chiqadi - bu koʻrgan/koʻrmagan
    // odam sharhlarini ajratib, boshqa turistlar uchun ishonchni oshiradi.
    const verifiedBooking = await this.bookingsRepo.findOne({
      where: [
        { userId, placeId: dto.placeId, status: BookingStatus.COMPLETED },
        { userId, placeId: dto.placeId, status: BookingStatus.CHECKED_IN },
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

  async findForPlace(placeId: string, page = 1, limit = 10) {
    const [items, total] = await this.reviewsRepo.findAndCount({
      where: { placeId, isVisible: true },
      relations: ['user'],
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async remove(id: string, userId: string) {
    const review = await this.reviewsRepo.findOne({ where: { id } });
    if (!review) throw new NotFoundException('Sharh topilmadi');
    if (review.userId !== userId) {
      throw new ForbiddenException('Bu sharh sizga tegishli emas');
    }
    const placeId = review.placeId;
    await this.reviewsRepo.remove(review);
    await this.recalculatePlaceRating(placeId);
    return { success: true };
  }

  async reply(reviewId: string, dto: ReplyReviewDto, ownerId: string) {
    const review = await this.reviewsRepo.findOne({
      where: { id: reviewId },
      relations: ['place'],
    });
    if (!review) throw new NotFoundException('Sharh topilmadi');
    if (review.place.ownerId !== ownerId) {
      throw new ForbiddenException("Faqat joy egasi sharhga javob bera oladi");
    }
    review.ownerReply = dto.reply;
    return this.reviewsRepo.save(review);
  }

  async markHelpful(id: string) {
    await this.reviewsRepo.increment({ id }, 'helpfulCount', 1);
    return { success: true };
  }

  /**
   * Har bir yangi/oʻchirilgan sharhdan keyin chaqiriladi -
   * Place.averageRating va reviewsCount ni qayta hisoblaydi.
   * Denormalizatsiya orqali joylar roʻyxatida har safar AVG() qilmasdan
   * tez saralash imkonini beradi.
   */
  private async recalculatePlaceRating(placeId: string) {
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
}
