import { PriceLevel } from '@app/common/enums';
import { TranslatedText } from '@app/common/entities/base.entity';
export declare class CreatePlaceDto {
    name: TranslatedText;
    shortDescription?: TranslatedText;
    fullDescription?: TranslatedText;
    history?: TranslatedText;
    categoryId: string;
    regionId: string;
    address: string;
    latitude: number;
    longitude: number;
    priceLevel?: PriceLevel;
    ticketPriceInfo?: TranslatedText;
    images?: string[];
    coverImageUrl?: string;
    openingHours?: Record<string, {
        open: string;
        close: string;
        closed?: boolean;
    }>;
    phoneNumber?: string;
    website?: string;
    hasBooking?: boolean;
    capacity?: number;
}
