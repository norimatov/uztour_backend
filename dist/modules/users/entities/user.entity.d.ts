import { BaseEntity } from '@app/common/entities/base.entity';
import { UserRole, Language } from '@app/common/enums';
import { Review } from '@app/modules/reviews/entities/review.entity';
import { Booking } from '@app/modules/bookings/entities/booking.entity';
export declare class User extends BaseEntity {
    email: string;
    password: string;
    fullName: string;
    phoneNumber: string;
    avatarUrl: string;
    role: UserRole;
    preferredLanguage: Language;
    countryOfOrigin: string;
    isActive: boolean;
    emailVerified: boolean;
    reviews: Review[];
    bookings: Booking[];
    hashPassword(): Promise<void>;
    validatePassword(plain: string): Promise<boolean>;
}
