import { Repository } from 'typeorm';
import { Booking } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { Place } from '@app/modules/places/entities/place.entity';
export declare class BookingsService {
    private bookingsRepo;
    private placesRepo;
    constructor(bookingsRepo: Repository<Booking>, placesRepo: Repository<Place>);
    create(dto: CreateBookingDto, userId: string): Promise<Booking>;
    findMine(userId: string): Promise<Booking[]>;
    findOne(id: string, userId: string): Promise<Booking>;
    findByConfirmationCode(code: string): Promise<Booking>;
    cancel(id: string, userId: string, reason?: string): Promise<Booking>;
    checkIn(confirmationCode: string): Promise<Booking>;
    findForPlace(placeId: string, ownerId: string): Promise<Booking[]>;
}
