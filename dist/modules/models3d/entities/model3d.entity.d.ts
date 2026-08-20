import { BaseEntity, TranslatedText } from '@app/common/entities/base.entity';
import { Model3DType } from '@app/common/enums';
import { Place } from '@app/modules/places/entities/place.entity';
export declare class Model3D extends BaseEntity {
    place: Place;
    placeId: string;
    title: TranslatedText;
    type: Model3DType;
    modelUrl: string;
    thumbnailUrl: string;
    description: TranslatedText;
    positionLat: number;
    positionLng: number;
    fileSizeBytes: number;
    cameraDefaults: {
        orbit?: string;
        fov?: number;
    };
    viewsCount: number;
    isActive: boolean;
}
