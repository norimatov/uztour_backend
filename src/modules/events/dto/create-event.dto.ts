import { ApiProperty } from '@nestjs/swagger';
import {
  IsObject,
  IsEnum,
  IsUUID,
  IsString,
  IsOptional,
  IsDateString,
  IsBoolean,
  IsNumber,
  IsArray,
} from 'class-validator';
import { EventType } from '@app/common/enums';
import { TranslatedText } from '@app/common/entities/base.entity';

export class CreateEventDto {
  @ApiProperty({ example: { uz: 'Nukusda "Bahor sadolari" festivali', ru: '...', en: '...' } })
  @IsObject()
  title: TranslatedText;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  description?: TranslatedText;

  @ApiProperty({ enum: EventType })
  @IsEnum(EventType)
  type: EventType;

  @ApiProperty()
  @IsUUID()
  regionId: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  venueName?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  latitude?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  longitude?: number;

  @ApiProperty()
  @IsDateString()
  startsAt: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  endsAt?: string;

  @ApiProperty({ type: [String], required: false })
  @IsOptional()
  @IsArray()
  images?: string[];

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  coverImageUrl?: string;

  @ApiProperty({ required: false, default: false })
  @IsOptional()
  @IsBoolean()
  isFree?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  ticketPrice?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  organizerName?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  organizerContact?: string;
}
