import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity, TranslatedText } from '@app/common/entities/base.entity';
import { PlaceType } from '@app/common/enums';
import { Place } from '@app/modules/places/entities/place.entity';

@Entity('categories')
export class Category extends BaseEntity {
  @Column({ type: 'enum', enum: PlaceType, unique: true })
  @Index()
  type: PlaceType;

  @Column({ type: 'jsonb' })
  name: TranslatedText;

  @Column({ type: 'jsonb', nullable: true })
  description: TranslatedText;

  @Column({ nullable: true })
  icon: string; // frontend icon key, e.g. "museum-icon"

  @Column({ nullable: true })
  colorHex: string; // brand color for this category on the map/UI

  @Column({ default: 0 })
  sortOrder: number;

  @OneToMany(() => Place, (place) => place.category)
  places: Place[];
}
