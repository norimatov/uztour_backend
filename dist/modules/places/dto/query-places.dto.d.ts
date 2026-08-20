import { PlaceType, PriceLevel, Language } from '@app/common/enums';
export declare class QueryPlacesDto {
    search?: string;
    type?: PlaceType;
    regionId?: string;
    priceLevel?: PriceLevel;
    lat?: number;
    lng?: number;
    radiusKm?: number;
    page?: number;
    limit?: number;
    lang?: Language;
    has3DModel?: boolean;
    hasBooking?: boolean;
    sortBy?: 'rating' | 'distance' | 'newest' | 'popular';
}
