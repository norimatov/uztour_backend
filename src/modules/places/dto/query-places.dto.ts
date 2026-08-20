import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, IsEnum, IsString, IsNumber, IsUUID, Min, Max } from 'class-validator';
import { PlaceType, PriceLevel, Language } from '@app/common/enums';

/**
 * Bosh sahifadagi qidiruv/filtr paneli, shuningdek AI yordamchi
 * (tool-use orqali) shu endpointdan foydalanadi.
 */
export class QueryPlacesDto {
  @ApiProperty({ required: false, description: 'Matn boʻyicha qidiruv (nomi, tavsifi)' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiProperty({ enum: PlaceType, required: false })
  @IsOptional()
  @IsEnum(PlaceType)
  type?: PlaceType;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsUUID()
  regionId?: string;

  @ApiProperty({ enum: PriceLevel, required: false })
  @IsOptional()
  @IsEnum(PriceLevel)
  priceLevel?: PriceLevel;

  @ApiProperty({ required: false, description: 'Foydalanuvchi kengligi - yaqin joylarni topish uchun' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  lat?: number;

  @ApiProperty({ required: false, description: 'Foydalanuvchi uzunligi' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  lng?: number;

  @ApiProperty({ required: false, default: 5, description: 'Radius (km) - lat/lng bilan birga' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0.1)
  @Max(200)
  radiusKm?: number;

  @ApiProperty({ required: false, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number;

  @ApiProperty({ required: false, default: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number;

  @ApiProperty({ enum: Language, required: false, description: 'Javob tili' })
  @IsOptional()
  @IsEnum(Language)
  lang?: Language;

  @ApiProperty({ required: false, description: 'Faqat 3D maketi bor joylar' })
  @IsOptional()
  has3DModel?: boolean;

  @ApiProperty({ required: false, description: 'Faqat bron qilish mumkin boʻlgan joylar' })
  @IsOptional()
  hasBooking?: boolean;

  @ApiProperty({
    required: false,
    enum: ['rating', 'distance', 'newest', 'popular'],
    default: 'rating',
  })
  @IsOptional()
  @IsString()
  sortBy?: 'rating' | 'distance' | 'newest' | 'popular';
}
