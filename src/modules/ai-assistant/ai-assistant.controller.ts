import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AiAssistantService } from './ai-assistant.service';
import { SendMessageDto } from './dto/chat.dto';
import { Public } from '@app/common/decorators/public.decorator';

@ApiTags('AI Assistant')
@Controller('ai')
export class AiAssistantController {
  constructor(private aiService: AiAssistantService) {}

  @Public()
  @Post('chat')
  @ApiOperation({
    summary: "AI yordamchi bilan suhbat (koʻp tilli, joy-kontekstli)",
    description:
      'QR skanerlab kelingan boʻlsa placeId yuboring - yordamchi shu joy haqida javob beradi. Aks holda umumiy sayohat yordamchisi sifatida ishlaydi.',
  })
  chat(@Body() dto: SendMessageDto) {
    return this.aiService.chat(dto);
  }
}
