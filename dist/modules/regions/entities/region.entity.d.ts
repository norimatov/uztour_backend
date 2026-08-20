import { BaseEntity, TranslatedText } from '@app/common/entities/base.entity';
import { Region as RegionEnum } from '@app/common/enums';
import { Place } from '@app/modules/places/entities/place.entity';
import { Event } from '@app/modules/events/entities/event.entity';
export declare class RegionEntity extends BaseEntity {
    code: RegionEnum;
    name: TranslatedText;
    description: TranslatedText;
    centerLat: number;
    centerLng: number;
    coverImageUrl: string;
    isAutonomousRepublic: boolean;
    places: Place[];
    events: Event[];
}
