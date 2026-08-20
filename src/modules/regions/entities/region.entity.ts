import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity, TranslatedText } from '@app/common/entities/base.entity';
import { Region as RegionEnum } from '@app/common/enums';
import { Place } from '@app/modules/places/entities/place.entity';
import { Event } from '@app/modules/events/entities/event.entity';

/**
 * Viloyatlar/respublika: Toshkent, Samarqand, Buxoro, Xorazm, Qoraqalpogʻiston va h.k.
 * Qoraqalpogʻiston alohida muhim - talabda aniq soʻralgan.
 */
@Entity('regions')
export class RegionEntity extends BaseEntity {
  @Column({ type: 'enum', enum: RegionEnum, unique: true })
  @Index()
  code: RegionEnum;

  @Column({ type: 'jsonb' })
  name: TranslatedText;

  @Column({ type: 'jsonb', nullable: true })
  description: TranslatedText;

  @Column('decimal', { precision: 10, scale: 7, nullable: true })
  centerLat: number;

  @Column('decimal', { precision: 10, scale: 7, nullable: true })
  centerLng: number;

  @Column({ nullable: true })
  coverImageUrl: string;

  @Column({ default: false })
  isAutonomousRepublic: boolean; // true faqat Qoraqalpogʻiston uchun

  @OneToMany(() => Place, (place) => place.region)
  places: Place[];

  @OneToMany(() => Event, (event) => event.region)
  events: Event[];
}
