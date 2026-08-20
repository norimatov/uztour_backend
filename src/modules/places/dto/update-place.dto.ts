import { PartialType } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { CreatePlaceDto } from './create-place.dto';
import { PlaceStatus } from '@app/common/enums';
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePlaceDto extends PartialType(CreatePlaceDto) {
  @ApiProperty({ enum: PlaceStatus, required: false })
  @IsOptional()
  @IsEnum(PlaceStatus)
  status?: PlaceStatus;
}
