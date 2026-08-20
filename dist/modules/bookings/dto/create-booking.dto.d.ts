import { BookingType } from '@app/common/enums';
export declare class CreateBookingDto {
    placeId: string;
    type: BookingType;
    scheduledFor: string;
    scheduledUntil?: string;
    guestsCount: number;
    specialRequests?: string;
    contactPhone?: string;
}
