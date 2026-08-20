import { Entity, Column, ManyToOne, JoinColumn, Index, Unique } from 'typeorm';
import { BaseEntity } from '@app/common/entities/base.entity';
import { Place } from '@app/modules/places/entities/place.entity';
import { User } from '@app/modules/users/entities/user.entity';

@Entity('reviews')
@Unique(['userId', 'placeId']) // bitta foydalanuvchi bitta joyga bitta sharh
export class Review extends BaseEntity {
  @ManyToOne(() => Place, (place) => place.reviews, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'place_id' })
  place: Place;

  @Column({ name: 'place_id' })
  @Index()
  placeId: string;

  @ManyToOne(() => User, (user) => user.reviews, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: string;

  @Column({ type: 'smallint' })
  rating: number; // 1-5

  @Column({ type: 'text', nullable: true })
  comment: string;

  @Column({ type: 'jsonb', default: [] })
  images: string[];

  @Column({ default: 0 })
  helpfulCount: number;

  @Column({ default: true })
  isVisible: boolean; // moderatsiya uchun yashirish imkoniyati

  @Column({ nullable: true })
  ownerReply: string; // biznes egasi javobi

  @Column({ default: false })
  isVerifiedVisit: boolean; // foydalanuvchi shu joyga tasdiqlangan booking orqali tashrif buyurgan
}
