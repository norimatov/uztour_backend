import { ApiProperty } from '@nestjs/swagger';
import {
  IsUUID,
  IsEnum,
  IsDateString,
  IsOptional,
  IsNumber,
  IsString,
  Min,
} from 'class-validator';
import { BookingType } from '@app/common/enums';

export class CreateBookingDto {
  @ApiProperty()
  @IsUUID()
  placeId: string;

  @ApiProperty({ enum: BookingType })
  @IsEnum(BookingType)
  type: BookingType;

  @ApiProperty({ example: '2026-08-15T14:00:00Z' })
  @IsDateString()
  scheduledFor: string;

  @ApiProperty({ required: false, description: 'Mehmonxona uchun chiqish sanasi' })
  @IsOptional()
  @IsDateString()
  scheduledUntil?: string;

  @ApiProperty({ default: 1 })
  @IsNumber()
  @Min(1)
  guestsCount: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  specialRequests?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  contactPhone?: string;
}
