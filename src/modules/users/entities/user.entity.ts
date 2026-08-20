import { Entity, Column, OneToMany, Index, BeforeInsert } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { BaseEntity } from '@app/common/entities/base.entity';
import { UserRole, Language } from '@app/common/enums';
import { Review } from '@app/modules/reviews/entities/review.entity';
import { Booking } from '@app/modules/bookings/entities/booking.entity';

@Entity('users')
export class User extends BaseEntity {
  @Column({ unique: true })
  @Index()
  email: string;

  @Column({ select: false }) // parol default so'rovlarda qaytmaydi
  password: string;

  @Column()
  fullName: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  avatarUrl: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.TOURIST })
  role: UserRole;

  @Column({ type: 'enum', enum: Language, default: Language.EN })
  preferredLanguage: Language; // AI yordamchi va UI shu tilda javob boshlaydi

  @Column({ nullable: true })
  countryOfOrigin: string; // turist statistikasi uchun, ixtiyoriy

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  emailVerified: boolean;

  @OneToMany(() => Review, (review) => review.user)
  reviews: Review[];

  @OneToMany(() => Booking, (booking) => booking.user)
  bookings: Booking[];

  @BeforeInsert()
  async hashPassword() {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 12);
    }
  }

  async validatePassword(plain: string): Promise<boolean> {
    return bcrypt.compare(plain, this.password);
  }
}
