import { CreatePlaceDto } from './create-place.dto';
import { PlaceStatus } from '@app/common/enums';
declare const UpdatePlaceDto_base: import("@nestjs/common").Type<Partial<CreatePlaceDto>>;
export declare class UpdatePlaceDto extends UpdatePlaceDto_base {
    status?: PlaceStatus;
}
export {};
