import {
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

/**
 * Har bir entity shu klassdan meros oladi.
 * Base class every entity extends - gives UUID id + timestamps + soft delete.
 */
export abstract class BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'timestamptz', nullable: true })
  deletedAt?: Date;
}

/**
 * Koʻp tilli matn maydonlari uchun interfeys.
 * Multilingual text field shape, stored as JSONB.
 * Har doim kamida uz va en boʻlishi shart, qolganlari ixtiyoriy.
 */
export interface TranslatedText {
  uz: string;
  ru?: string;
  en?: string;
  kaa?: string; // Qoraqalpoq tili - Qoraqalpogʻiston obyektlari uchun muhim
  ar?: string;
  zh?: string;
  ko?: string;
  tr?: string;
  [key: string]: string | undefined;
}

/**
 * Berilgan tildagi matnni qaytaradi, topilmasa uz/en ga qaytadi (fallback).
 */
export function resolveTranslation(
  text: TranslatedText | null | undefined,
  lang: string,
): string {
  if (!text) return '';
  return text[lang] || text.uz || text.en || Object.values(text)[0] || '';
}
