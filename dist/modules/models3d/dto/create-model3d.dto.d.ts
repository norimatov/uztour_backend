import { Model3DType } from '@app/common/enums';
import { TranslatedText } from '@app/common/entities/base.entity';
export declare class CreateModel3DDto {
    placeId: string;
    title: TranslatedText;
    type: Model3DType;
    modelUrl: string;
    thumbnailUrl?: string;
    description?: TranslatedText;
    fileSizeBytes?: number;
}
