import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private bookingsService;
    constructor(bookingsService: BookingsService);
    create(dto: CreateBookingDto, user: any): Promise<import("./entities/booking.entity").Booking>;
    findMine(user: any): Promise<import("./entities/booking.entity").Booking[]>;
    findOne(id: string, user: any): Promise<import("./entities/booking.entity").Booking>;
    cancel(id: string, user: any, reason?: string): Promise<import("./entities/booking.entity").Booking>;
    findByCode(code: string): Promise<import("./entities/booking.entity").Booking>;
    checkIn(code: string): Promise<import("./entities/booking.entity").Booking>;
    findForPlace(placeId: string, user: any): Promise<import("./entities/booking.entity").Booking[]>;
}
