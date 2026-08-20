import { Language, AiConversationChannel } from '@app/common/enums';
export declare class ChatMessageDto {
    role: 'user' | 'assistant';
    content: string;
}
export declare class SendMessageDto {
    message: string;
    placeId?: string;
    language?: Language;
    channel?: AiConversationChannel;
    history?: ChatMessageDto[];
    userLat?: number;
    userLng?: number;
}
