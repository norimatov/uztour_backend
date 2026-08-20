import { BaseEntity } from '@app/common/entities/base.entity';
import { BookingType, BookingStatus, PaymentStatus } from '@app/common/enums';
import { Place } from '@app/modules/places/entities/place.entity';
import { User } from '@app/modules/users/entities/user.entity';
export declare class Booking extends BaseEntity {
    confirmationCode: string;
    place: Place;
    placeId: string;
    user: User;
    userId: string;
    type: BookingType;
    status: BookingStatus;
    scheduledFor: Date;
    scheduledUntil: Date;
    guestsCount: number;
    totalPrice: number;
    currency: string;
    paymentStatus: PaymentStatus;
    specialRequests: string;
    contactPhone: string;
    checkedInAt: Date;
    cancelledAt: Date;
    cancellationReason: string;
}
