import {
  Entity,
  Column,
  ManyToOne,
  OneToMany,
  OneToOne,
  JoinColumn,
  Index,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { BaseEntity, TranslatedText } from '@app/common/entities/base.entity';
import { PlaceStatus, PriceLevel } from '@app/common/enums';
import { Category } from '@app/modules/categories/entities/category.entity';
import { RegionEntity } from '@app/modules/regions/entities/region.entity';
import { User } from '@app/modules/users/entities/user.entity';
import { Review } from '@app/modules/reviews/entities/review.entity';
import { QrCode } from '@app/modules/qrcodes/entities/qrcode.entity';
import { Model3D } from '@app/modules/models3d/entities/model3d.entity';
import { Booking } from '@app/modules/bookings/entities/booking.entity';

@Entity('places')
@Index(['latitude', 'longitude']) // tez geo-qidiruv uchun
export class Place extends BaseEntity {
  @Column({ type: 'jsonb' })
  name: TranslatedText;

  @Column({ type: 'jsonb', nullable: true })
  shortDescription: TranslatedText; // karta pin/kartochka uchun qisqa

  @Column({ type: 'jsonb', nullable: true })
  fullDescription: TranslatedText; // batafsil sahifa uchun

  @Column({ type: 'jsonb', nullable: true })
  history: TranslatedText; // tarixiy maʼlumot - AI yordamchi shundan foydalanadi

  @ManyToOne(() => Category, (category) => category.places, { eager: true })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @Column({ name: 'category_id' })
  categoryId: string;

  @ManyToOne(() => RegionEntity, (region) => region.places, { eager: true })
  @JoinColumn({ name: 'region_id' })
  region: RegionEntity;

  @Column({ name: 'region_id' })
  regionId: string;

  @Column()
  address: string;

  @Column('decimal', { precision: 10, scale: 7 })
  @Index()
  latitude: number;

  @Column('decimal', { precision: 10, scale: 7 })
  @Index()
  longitude: number;

  @Column({ type: 'enum', enum: PlaceStatus, default: PlaceStatus.DRAFT })
  @Index()
  status: PlaceStatus;

  @Column({ type: 'enum', enum: PriceLevel, default: PriceLevel.MODERATE })
  priceLevel: PriceLevel;

  @Column({ type: 'jsonb', nullable: true })
  ticketPriceInfo: TranslatedText; // "Kattalar: 30,000 so'm, o'quvchilar: 15,000 so'm"

  @Column({ type: 'jsonb', default: [] })
  images: string[]; // CDN URL ro'yxati, birinchisi - asosiy rasm

  @Column({ nullable: true })
  coverImageUrl: string;

  @Column({ type: 'jsonb', nullable: true })
  openingHours: Record<string, { open: string; close: string; closed?: boolean }>;
  // masalan: { "monday": { "open": "09:00", "close": "18:00" }, "friday": { "closed": true } }

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  website: string;

  @Column({ type: 'jsonb', nullable: true })
  socialLinks: { instagram?: string; telegram?: string; facebook?: string };

  @Column({ default: false })
  hasBooking: boolean; // joy bron qilish imkoniyati bormi

  @Column({ default: false })
  has3DModel: boolean; // 3D maket mavjudmi (tez filtr uchun denormalized flag)

  @Column({ default: 0 })
  capacity: number; // stollar/xonalar soni, booking uchun

  @Column('decimal', { precision: 3, scale: 2, default: 0 })
  @Index()
  averageRating: number; // 0.00 - 5.00, review'lardan hisoblanadi

  @Column({ default: 0 })
  reviewsCount: number;

  @Column({ default: 0 })
  viewsCount: number; // analytics uchun

  @Column({ default: false })
  isFeatured: boolean; // bosh sahifada koʻrsatish uchun

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'owner_id' })
  owner: User; // biznes egasi, o'zi boshqaradigan joy

  @Column({ name: 'owner_id', nullable: true })
  ownerId: string;

  @OneToOne(() => QrCode, (qr) => qr.place)
  qrCode: QrCode;

  @OneToMany(() => Model3D, (model) => model.place)
  models3d: Model3D[];

  @OneToMany(() => Review, (review) => review.place)
  reviews: Review[];

  @OneToMany(() => Booking, (booking) => booking.place)
  bookings: Booking[];

  @ManyToMany(() => Place)
  @JoinTable({
    name: 'place_nearby',
    joinColumn: { name: 'place_id' },
    inverseJoinColumn: { name: 'nearby_place_id' },
  })
  nearbyPlaces: Place[]; // AI yordamchi "yaqin atrofda nima bor" javobi uchun
}
