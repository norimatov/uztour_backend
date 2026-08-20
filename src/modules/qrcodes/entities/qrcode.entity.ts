import { Entity, Column, OneToOne, JoinColumn, Index } from 'typeorm';
import { BaseEntity } from '@app/common/entities/base.entity';
import { Place } from '@app/modules/places/entities/place.entity';

/**
 * Har bir joyda (muzey, kafe, haykal...) jismoniy QR-kod turadi.
 * Skanerlaganda foydalanuvchi shu joyga bogʻlangan AI-suhbat sahifasiga oʻtadi,
 * va u yerda til avtomatik aniqlanadi/tanlanadi.
 *
 * Physical QR at each location. Scanning opens an AI chat scoped to that place.
 */
@Entity('qr_codes')
export class QrCode extends BaseEntity {
  @OneToOne(() => Place, (place) => place.qrCode, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'place_id' })
  place: Place;

  @Column({ name: 'place_id', unique: true })
  placeId: string;

  @Column({ unique: true })
  @Index()
  code: string; // qisqa unikal token, masalan "REG-SAM-0142"

  @Column()
  deepLinkUrl: string; // https://uzbektour.uz/ai/REG-SAM-0142

  @Column({ type: 'text' })
  svgContent: string; // generatsiya qilingan QR SVG (bosib chiqarish uchun)

  @Column({ default: 0 })
  scanCount: number; // qancha marta skanerlangan - analytics

  @Column({ nullable: true })
  lastScannedAt: Date;

  @Column({ default: true })
  isActive: boolean;
}
