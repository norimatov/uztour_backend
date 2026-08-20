import { ApiProperty } from '@nestjs/swagger';
import { IsObject, IsEnum, IsUUID, IsString, IsOptional, IsNumber } from 'class-validator';
import { Model3DType } from '@app/common/enums';
import { TranslatedText } from '@app/common/entities/base.entity';

export class CreateModel3DDto {
  @ApiProperty()
  @IsUUID()
  placeId: string;

  @ApiProperty({ example: { uz: 'Registon maydoni maketi', en: '3D model of Registan Square' } })
  @IsObject()
  title: TranslatedText;

  @ApiProperty({ enum: Model3DType })
  @IsEnum(Model3DType)
  type: Model3DType;

  @ApiProperty({ description: '.glb fayl manzili (CDN)' })
  @IsString()
  modelUrl: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  thumbnailUrl?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  description?: TranslatedText;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  fileSizeBytes?: number;
}
