import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { QrCode } from './entities/qrcode.entity';
export declare class QrCodesService {
    private qrRepo;
    private configService;
    constructor(qrRepo: Repository<QrCode>, configService: ConfigService);
    generateForPlace(placeId: string, regionCode: string): Promise<QrCode>;
    findByCode(code: string): Promise<QrCode>;
    regenerateSvg(id: string): Promise<{
        svgContent: string;
        place: import("../places/entities/place.entity").Place;
        placeId: string;
        code: string;
        deepLinkUrl: string;
        scanCount: number;
        lastScannedAt: Date;
        isActive: boolean;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt?: Date;
    }>;
    getStats(placeId: string): Promise<{
        scanCount: number;
        lastScannedAt: Date;
        code: string;
    }>;
}
