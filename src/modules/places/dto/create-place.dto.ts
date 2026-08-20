import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsUUID,
  IsNumber,
  IsEnum,
  IsOptional,
  IsObject,
  IsArray,
  Min,
  Max,
  IsBoolean,
} from 'class-validator';
import { PriceLevel } from '@app/common/enums';
import { TranslatedText } from '@app/common/entities/base.entity';

export class CreatePlaceDto {
  @ApiProperty({ example: { uz: 'Registon maydoni', ru: 'Регистан', en: 'Registan Square' } })
  @IsObject()
  name: TranslatedText;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  shortDescription?: TranslatedText;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  fullDescription?: TranslatedText;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  history?: TranslatedText;

  @ApiProperty()
  @IsUUID()
  categoryId: string;

  @ApiProperty()
  @IsUUID()
  regionId: string;

  @ApiProperty()
  @IsString()
  address: string;

  @ApiProperty({ example: 39.6542 })
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude: number;

  @ApiProperty({ example: 66.9597 })
  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude: number;

  @ApiProperty({ enum: PriceLevel, required: false })
  @IsOptional()
  @IsEnum(PriceLevel)
  priceLevel?: PriceLevel;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  ticketPriceInfo?: TranslatedText;

  @ApiProperty({ type: [String], required: false })
  @IsOptional()
  @IsArray()
  images?: string[];

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  coverImageUrl?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  openingHours?: Record<string, { open: string; close: string; closed?: boolean }>;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  phoneNumber?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  website?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  hasBooking?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  capacity?: number;
}
