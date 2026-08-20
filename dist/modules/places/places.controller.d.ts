import { PlacesService } from './places.service';
import { CreatePlaceDto } from './dto/create-place.dto';
import { UpdatePlaceDto } from './dto/update-place.dto';
import { QueryPlacesDto } from './dto/query-places.dto';
export declare class PlacesController {
    private placesService;
    constructor(placesService: PlacesService);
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
            status: import("@app/common/enums").PlaceStatus;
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
            nearbyPlaces: import("./entities/place.entity").Place[];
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
    findFeatured(limit?: number): Promise<import("./entities/place.entity").Place[]>;
    findOne(id: string): Promise<import("./entities/place.entity").Place>;
    findNearby(id: string, limit?: number): Promise<import("./entities/place.entity").Place[]>;
    create(dto: CreatePlaceDto, user: any): Promise<import("./entities/place.entity").Place>;
    update(id: string, dto: UpdatePlaceDto): Promise<import("./entities/place.entity").Place>;
    remove(id: string): Promise<{
        success: boolean;
    }>;
}
