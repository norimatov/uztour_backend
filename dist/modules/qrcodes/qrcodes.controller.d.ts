import { QrCodesService } from './qrcodes.service';
export declare class QrCodesController {
    private qrService;
    constructor(qrService: QrCodesService);
    scan(code: string): Promise<import("./entities/qrcode.entity").QrCode>;
    regenerate(id: string): Promise<{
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
    stats(placeId: string): Promise<{
        scanCount: number;
        lastScannedAt: Date;
        code: string;
    }>;
}
