import { Entity, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { BaseEntity } from '@app/common/entities/base.entity';
import { BookingType, BookingStatus, PaymentStatus } from '@app/common/enums';
import { Place } from '@app/modules/places/entities/place.entity';
import { User } from '@app/modules/users/entities/user.entity';

/**
 * Universal booking (band qilish) - muzey chiptasi, kafe stoli,
 * mehmonxona xonasi va tadbir chiptasi hammasi shu bitta modelda,
 * type maydoni orqali farqlanadi. Bu backendni sodda va kengaytiriladigan qiladi.
 */
@Entity('bookings')
@Index(['place', 'scheduledFor'])
export class Booking extends BaseEntity {
  @Column({ unique: true })
  @Index()
  confirmationCode: string; // masalan "UZT-8F2K91" - joyidagi qabulda koʻrsatiladi

  @ManyToOne(() => Place, (place) => place.bookings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'place_id' })
  place: Place;

  @Column({ name: 'place_id' })
  placeId: string;

  @ManyToOne(() => User, (user) => user.bookings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: string;

  @Column({ type: 'enum', enum: BookingType })
  type: BookingType;

  @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.PENDING })
  @Index()
  status: BookingStatus;

  @Column({ type: 'timestamptz' })
  scheduledFor: Date; // tashrif/rezervatsiya sanasi va vaqti

  @Column({ nullable: true, type: 'timestamptz' })
  scheduledUntil: Date; // mehmonxona uchun chiqish sanasi

  @Column({ default: 1 })
  guestsCount: number;

  @Column('decimal', { precision: 12, scale: 2, default: 0 })
  totalPrice: number;

  @Column({ default: 'UZS' })
  currency: string;

  @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.UNPAID })
  paymentStatus: PaymentStatus;

  @Column({ type: 'text', nullable: true })
  specialRequests: string; // "deraza yonida stol", "nogironlar aravachasi kerak"

  @Column({ nullable: true })
  contactPhone: string;

  @Column({ nullable: true })
  checkedInAt: Date;

  @Column({ nullable: true })
  cancelledAt: Date;

  @Column({ type: 'text', nullable: true })
  cancellationReason: string;
}
