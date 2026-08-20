import { Repository } from 'typeorm';
import { QrCodesService } from './qrcodes.service';
import { RegionEntity } from '@app/modules/regions/entities/region.entity';
export declare class PlaceCreatedListener {
    private qrCodesService;
    private regionsRepo;
    private readonly logger;
    constructor(qrCodesService: QrCodesService, regionsRepo: Repository<RegionEntity>);
    handlePlaceCreated(payload: {
        placeId: string;
        regionId: string;
    }): Promise<void>;
}
