import { BaseEntity, TranslatedText } from '@app/common/entities/base.entity';
import { PlaceType } from '@app/common/enums';
import { Place } from '@app/modules/places/entities/place.entity';
export declare class Category extends BaseEntity {
    type: PlaceType;
    name: TranslatedText;
    description: TranslatedText;
    icon: string;
    colorHex: string;
    sortOrder: number;
    places: Place[];
}
