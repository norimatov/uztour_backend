import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsUUID, IsEnum, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { Language, AiConversationChannel } from '@app/common/enums';

export class ChatMessageDto {
  @ApiProperty({ enum: ['user', 'assistant'] })
  @IsEnum(['user', 'assistant'])
  role: 'user' | 'assistant';

  @ApiProperty()
  @IsString()
  content: string;
}

export class SendMessageDto {
  @ApiProperty({ description: 'Foydalanuvchi savoli' })
  @IsString()
  message: string;

  @ApiProperty({ required: false, description: 'Agar QR orqali kirilgan boʻlsa - shu joyga bogʻlanadi' })
  @IsOptional()
  @IsUUID()
  placeId?: string;

  @ApiProperty({ required: false, enum: Language, description: 'Aniqlanmasa avtomatik aniqlanadi' })
  @IsOptional()
  @IsEnum(Language)
  language?: Language;

  @ApiProperty({ required: false, enum: AiConversationChannel })
  @IsOptional()
  @IsEnum(AiConversationChannel)
  channel?: AiConversationChannel;

  @ApiProperty({ required: false, description: 'Suhbat davomiyligi uchun oldingi xabarlar' })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChatMessageDto)
  history?: ChatMessageDto[];

  @ApiProperty({ required: false, description: 'Foydalanuvchi joriy koordinatalari (GPS)' })
  @IsOptional()
  userLat?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  userLng?: number;
}
