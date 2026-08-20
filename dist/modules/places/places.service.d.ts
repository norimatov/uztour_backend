import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Place } from './entities/place.entity';
import { CreatePlaceDto } from './dto/create-place.dto';
import { UpdatePlaceDto } from './dto/update-place.dto';
import { QueryPlacesDto } from './dto/query-places.dto';
import { PlaceStatus } from '@app/common/enums';
export declare class PlacesService {
    private placesRepo;
    private eventEmitter;
    constructor(placesRepo: Repository<Place>, eventEmitter: EventEmitter2);
    create(dto: CreatePlaceDto, ownerId?: string): Promise<Place>;
    findAll(query: QueryPlacesDto): Promise<{
        items: {
            distanceKm: number | undefined;
            name: import("../../common/entities/base.entity").TranslatedText;
            shortDescription: import("../../common/entities/base.entity").TranslatedText;
            fullDescription: import("../../common/entities/base.entity").TranslatedText;
            history: import("../../common/entities/base.entity").TranslatedText;
            category: import("../categories/entities/category.entity").Category;
            categoryId: string;
            region: import("../regions/entities/region.entity").RegionEntity;
            regionId: string;
            address: string;
            latitude: number;
            longitude: number;
            status: PlaceStatus;
            priceLevel: import("@app/common/enums").PriceLevel;
            ticketPriceInfo: import("../../common/entities/base.entity").TranslatedText;
            images: string[];
            coverImageUrl: string;
            openingHours: Record<string, {
                open: string;
                close: string;
                closed?: boolean;
            }>;
            phoneNumber: string;
            website: string;
            socialLinks: {
                instagram?: string;
                telegram?: string;
                facebook?: string;
            };
            hasBooking: boolean;
            has3DModel: boolean;
            capacity: number;
            averageRating: number;
            reviewsCount: number;
            viewsCount: number;
            isFeatured: boolean;
            owner: import("../users/entities/user.entity").User;
            ownerId: string;
            qrCode: import("../qrcodes/entities/qrcode.entity").QrCode;
            models3d: import("../models3d/entities/model3d.entity").Model3D[];
            reviews: import("../reviews/entities/review.entity").Review[];
            bookings: import("../bookings/entities/booking.entity").Booking[];
            nearbyPlaces: Place[];
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt?: Date;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<Place>;
    findFeatured(limit?: number): Promise<Place[]>;
    findNearby(placeId: string, limit?: number): Promise<Place[]>;
    update(id: string, dto: UpdatePlaceDto): Promise<Place>;
    remove(id: string): Promise<{
        success: boolean;
    }>;
    recalculateRating(placeId: string, newAverage: number, newCount: number): Promise<void>;
}
