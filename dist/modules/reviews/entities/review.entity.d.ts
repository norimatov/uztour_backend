import { BaseEntity } from '@app/common/entities/base.entity';
import { Place } from '@app/modules/places/entities/place.entity';
import { User } from '@app/modules/users/entities/user.entity';
export declare class Review extends BaseEntity {
    place: Place;
    placeId: string;
    user: User;
    userId: string;
    rating: number;
    comment: string;
    images: string[];
    helpfulCount: number;
    isVisible: boolean;
    ownerReply: string;
    isVerifiedVisit: boolean;
}
