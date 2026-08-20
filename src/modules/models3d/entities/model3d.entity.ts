import { Entity, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { BaseEntity, TranslatedText } from '@app/common/entities/base.entity';
import { Model3DType } from '@app/common/enums';
import { Place } from '@app/modules/places/entities/place.entity';

/**
 * Har bir muzey/haykal/meʼmoriy yodgorlik uchun 3D maket.
 * Foydalanuvchi tanlab (ixtiyoriy ravishda) ochib koʻrishi mumkin - talab shunday.
 *
 * Optional 3D model the user can open on demand for a place/monument.
 * glTF/GLB format expected - standard for web 3D viewers (three.js / model-viewer).
 */
@Entity('models_3d')
export class Model3D extends BaseEntity {
  @ManyToOne(() => Place, (place) => place.models3d, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'place_id' })
  place: Place;

  @Column({ name: 'place_id' })
  @Index()
  placeId: string;

  @Column({ type: 'jsonb' })
  title: TranslatedText; // masalan "Registon maydoni maketi"

  @Column({ type: 'enum', enum: Model3DType })
  type: Model3DType;

  @Column()
  modelUrl: string; // .glb fayl CDN manzili

  @Column({ nullable: true })
  thumbnailUrl: string; // 3D ochilishidan oldingi preview rasm

  @Column({ type: 'jsonb', nullable: true })
  description: TranslatedText;

  @Column('decimal', { precision: 10, scale: 7, nullable: true })
  positionLat: number; // agar aynan shu joyning bir qismi bo'lsa (masalan haykal)

  @Column('decimal', { precision: 10, scale: 7, nullable: true })
  positionLng: number;

  @Column({ default: 0 })
  fileSizeBytes: number; // frontend "yuklab olishdan oldin ogohlantirish" uchun

  @Column({ type: 'jsonb', nullable: true })
  cameraDefaults: { orbit?: string; fov?: number }; // model-viewer boshlangʻich kamera

  @Column({ default: 0 })
  viewsCount: number;

  @Column({ default: true })
  isActive: boolean;
}
