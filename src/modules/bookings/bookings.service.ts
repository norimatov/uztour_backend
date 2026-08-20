import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuid } from 'uuid';
import { Booking } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { Place } from '@app/modules/places/entities/place.entity';
import { BookingStatus } from '@app/common/enums';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking) private bookingsRepo: Repository<Booking>,
    @InjectRepository(Place) private placesRepo: Repository<Place>,
  ) {}

  async create(dto: CreateBookingDto, userId: string) {
    const place = await this.placesRepo.findOne({ where: { id: dto.placeId } });
    if (!place) throw new NotFoundException('Joy topilmadi');
    if (!place.hasBooking) {
      throw new BadRequestException('Bu joy uchun oldindan bron qilish yoqilmagan');
    }

    const confirmationCode = `UZT-${uuid().slice(0, 8).toUpperCase()}`;

    const booking = this.bookingsRepo.create({
      ...dto,
      userId,
      confirmationCode,
      scheduledFor: new Date(dto.scheduledFor),
      scheduledUntil: dto.scheduledUntil ? new Date(dto.scheduledUntil) : undefined,
      status: BookingStatus.PENDING,
    });

    return this.bookingsRepo.save(booking);
  }

  async findMine(userId: string) {
    return this.bookingsRepo.find({
      where: { userId },
      relations: ['place', 'place.category'],
      order: { scheduledFor: 'DESC' },
    });
  }

  async findOne(id: string, userId: string) {
    const booking = await this.bookingsRepo.findOne({
      where: { id },
      relations: ['place', 'user'],
    });
    if (!booking) throw new NotFoundException('Bron topilmadi');
    if (booking.userId !== userId) {
      throw new BadRequestException('Bu bron sizga tegishli emas');
    }
    return booking;
  }

  async findByConfirmationCode(code: string) {
    // qabulda (frontdesk) tekshirish uchun - autentifikatsiyasiz ochiq
    const booking = await this.bookingsRepo.findOne({
      where: { confirmationCode: code },
      relations: ['place', 'user'],
    });
    if (!booking) throw new NotFoundException('Bron topilmadi');
    return booking;
  }

  async cancel(id: string, userId: string, reason?: string) {
    const booking = await this.findOne(id, userId);
    if ([BookingStatus.COMPLETED, BookingStatus.CANCELLED].includes(booking.status)) {
      throw new BadRequestException('Bu bronni bekor qilib boʻlmaydi');
    }
    booking.status = BookingStatus.CANCELLED;
    booking.cancelledAt = new Date();
    booking.cancellationReason = reason;
    return this.bookingsRepo.save(booking);
  }

  async checkIn(confirmationCode: string) {
    // joydagi xodim tomonidan chaqiriladi (owner/moderator roli)
    const booking = await this.findByConfirmationCode(confirmationCode);
    if (booking.status !== BookingStatus.CONFIRMED && booking.status !== BookingStatus.PENDING) {
      throw new BadRequestException('Bu bron check-in uchun mos holatda emas');
    }
    booking.status = BookingStatus.CHECKED_IN;
    booking.checkedInAt = new Date();
    return this.bookingsRepo.save(booking);
  }

  async findForPlace(placeId: string, ownerId: string) {
    const place = await this.placesRepo.findOne({ where: { id: placeId } });
    if (!place) throw new NotFoundException('Joy topilmadi');
    if (place.ownerId !== ownerId) {
      throw new BadRequestException('Bu joy sizga tegishli emas');
    }
    return this.bookingsRepo.find({
      where: { placeId },
      relations: ['user'],
      order: { scheduledFor: 'ASC' },
    });
  }
}
