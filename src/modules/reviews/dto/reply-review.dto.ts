import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class ReplyReviewDto {
  @ApiProperty({ example: 'Tashrifingiz uchun rahmat! Sizni yana kutamiz.' })
  @IsString()
  reply: string;
}
