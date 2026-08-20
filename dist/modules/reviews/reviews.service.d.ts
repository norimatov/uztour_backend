import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { Place } from '@app/modules/places/entities/place.entity';
import { Booking } from '@app/modules/bookings/entities/booking.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReplyReviewDto } from './dto/reply-review.dto';
export declare class ReviewsService {
    private reviewsRepo;
    private placesRepo;
    private bookingsRepo;
    constructor(reviewsRepo: Repository<Review>, placesRepo: Repository<Place>, bookingsRepo: Repository<Booking>);
    create(dto: CreateReviewDto, userId: string): Promise<Review>;
    findForPlace(placeId: string, page?: number, limit?: number): Promise<{
        items: Review[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    remove(id: string, userId: string): Promise<{
        success: boolean;
    }>;
    reply(reviewId: string, dto: ReplyReviewDto, ownerId: string): Promise<Review>;
    markHelpful(id: string): Promise<{
        success: boolean;
    }>;
    private recalculatePlaceRating;
}
