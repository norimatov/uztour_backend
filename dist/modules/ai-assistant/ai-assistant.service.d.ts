import { ConfigService } from '@nestjs/config';
import { SendMessageDto } from './dto/chat.dto';
import { PlacesService } from '@app/modules/places/places.service';
import { EventsService } from '@app/modules/events/events.service';
import { Language } from '@app/common/enums';
export declare class AiAssistantService {
    private configService;
    private placesService;
    private eventsService;
    private readonly logger;
    private readonly apiKey;
    private readonly model;
    constructor(configService: ConfigService, placesService: PlacesService, eventsService: EventsService);
    chat(dto: SendMessageDto): Promise<{
        reply: any;
        language: Language;
        placeContext: {
            id: any;
            name: any;
        } | null;
    }>;
    private buildSystemPrompt;
    private callClaudeWithTools;
    private executeTool;
    private anthropicRequest;
    private fallbackResponse;
}
