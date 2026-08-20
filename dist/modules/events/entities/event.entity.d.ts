import { BaseEntity, TranslatedText } from '@app/common/entities/base.entity';
import { EventType, EventStatus } from '@app/common/enums';
import { RegionEntity } from '@app/modules/regions/entities/region.entity';
import { Place } from '@app/modules/places/entities/place.entity';
export declare class Event extends BaseEntity {
    title: TranslatedText;
    description: TranslatedText;
    type: EventType;
    status: EventStatus;
    region: RegionEntity;
    regionId: string;
    venueName: string;
    latitude: number;
    longitude: number;
    startsAt: Date;
    endsAt: Date;
    images: string[];
    coverImageUrl: string;
    isFree: boolean;
    ticketPrice: number;
    ticketUrl: string;
    organizerName: string;
    organizerContact: string;
    isFeatured: boolean;
    interestedCount: number;
    relatedPlaces: Place[];
}
