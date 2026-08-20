import { BaseEntity } from '@app/common/entities/base.entity';
import { Place } from '@app/modules/places/entities/place.entity';
export declare class QrCode extends BaseEntity {
    place: Place;
    placeId: string;
    code: string;
    deepLinkUrl: string;
    svgContent: string;
    scanCount: number;
    lastScannedAt: Date;
    isActive: boolean;
}
