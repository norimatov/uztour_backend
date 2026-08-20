import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReplyReviewDto } from './dto/reply-review.dto';
export declare class ReviewsController {
    private reviewsService;
    constructor(reviewsService: ReviewsService);
    findForPlace(placeId: string, page?: number, limit?: number): Promise<{
        items: import("./entities/review.entity").Review[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    create(dto: CreateReviewDto, user: any): Promise<import("./entities/review.entity").Review>;
    remove(id: string, user: any): Promise<{
        success: boolean;
    }>;
    markHelpful(id: string): Promise<{
        success: boolean;
    }>;
    reply(id: string, dto: ReplyReviewDto, user: any): Promise<import("./entities/review.entity").Review>;
}
