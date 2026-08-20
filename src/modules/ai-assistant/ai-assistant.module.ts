import { Module } from '@nestjs/common';
import { AiAssistantService } from './ai-assistant.service';
import { AiAssistantController } from './ai-assistant.controller';
import { PlacesModule } from '@app/modules/places/places.module';
import { EventsModule } from '@app/modules/events/events.module';

@Module({
  imports: [PlacesModule, EventsModule],
  controllers: [AiAssistantController],
  providers: [AiAssistantService],
})
export class AiAssistantModule {}
