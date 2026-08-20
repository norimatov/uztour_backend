import { Entity, Column, ManyToOne, JoinColumn, Index, ManyToMany, JoinTable } from 'typeorm';
import { BaseEntity, TranslatedText } from '@app/common/entities/base.entity';
import { EventType, EventStatus } from '@app/common/enums';
import { RegionEntity } from '@app/modules/regions/entities/region.entity';
import { Place } from '@app/modules/places/entities/place.entity';

/**
 * Tadbirlar: gid/festival, konsertlar, koʻrgazmalar, bayramlar.
 * Talabda aniq aytilgan: "Qoraqalpogʻistondagi hamma Gidlar, konsertlar va
 * qiziqarli bazimlar" - regionId orqali Qoraqalpogʻistonga filtrlash mumkin.
 */
@Entity('events')
@Index(['region', 'startsAt'])
export class Event extends BaseEntity {
  @Column({ type: 'jsonb' })
  title: TranslatedText;

  @Column({ type: 'jsonb', nullable: true })
  description: TranslatedText;

  @Column({ type: 'enum', enum: EventType })
  @Index()
  type: EventType;

  @Column({ type: 'enum', enum: EventStatus, default: EventStatus.UPCOMING })
  @Index()
  status: EventStatus;

  @ManyToOne(() => RegionEntity, (region) => region.events, { eager: true })
  @JoinColumn({ name: 'region_id' })
  region: RegionEntity;

  @Column({ name: 'region_id' })
  @Index()
  regionId: string;

  @Column({ nullable: true })
  venueName: string; // "Nukus davlat filarmoniyasi"

  @Column('decimal', { precision: 10, scale: 7, nullable: true })
  latitude: number;

  @Column('decimal', { precision: 10, scale: 7, nullable: true })
  longitude: number;

  @Column({ type: 'timestamptz' })
  @Index()
  startsAt: Date;

  @Column({ type: 'timestamptz', nullable: true })
  endsAt: Date;

  @Column({ type: 'jsonb', default: [] })
  images: string[];

  @Column({ nullable: true })
  coverImageUrl: string;

  @Column({ default: false })
  isFree: boolean;

  @Column('decimal', { precision: 12, scale: 2, nullable: true })
  ticketPrice: number;

  @Column({ nullable: true })
  ticketUrl: string; // tashqi chipta sotish tizimi bo'lsa

  @Column({ nullable: true })
  organizerName: string;

  @Column({ nullable: true })
  organizerContact: string;

  @Column({ default: false })
  isFeatured: boolean;

  @Column({ default: 0 })
  interestedCount: number; // "qiziqaman" bosganlar soni

  @ManyToMany(() => Place)
  @JoinTable({
    name: 'event_related_places',
    joinColumn: { name: 'event_id' },
    inverseJoinColumn: { name: 'place_id' },
  })
  relatedPlaces: Place[];
}
