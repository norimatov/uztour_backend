import { AiAssistantService } from './ai-assistant.service';
import { SendMessageDto } from './dto/chat.dto';
export declare class AiAssistantController {
    private aiService;
    constructor(aiService: AiAssistantService);
    chat(dto: SendMessageDto): Promise<{
        reply: any;
        language: import("../../common/enums").Language;
        placeContext: {
            id: any;
            name: any;
        } | null;
    }>;
}
