import { EventType } from '@app/common/enums';
import { TranslatedText } from '@app/common/entities/base.entity';
export declare class CreateEventDto {
    title: TranslatedText;
    description?: TranslatedText;
    type: EventType;
    regionId: string;
    venueName?: string;
    latitude?: number;
    longitude?: number;
    startsAt: string;
    endsAt?: string;
    images?: string[];
    coverImageUrl?: string;
    isFree?: boolean;
    ticketPrice?: number;
    organizerName?: string;
    organizerContact?: string;
}
