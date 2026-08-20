"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QrCodesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const config_1 = require("@nestjs/config");
const QRCode = require("qrcode");
const uuid_1 = require("uuid");
const qrcode_entity_1 = require("./entities/qrcode.entity");
let QrCodesService = class QrCodesService {
    constructor(qrRepo, configService) {
        this.qrRepo = qrRepo;
        this.configService = configService;
    }
    async generateForPlace(placeId, regionCode) {
        const shortCode = `${regionCode.slice(0, 3).toUpperCase()}-${(0, uuid_1.v4)().slice(0, 6).toUpperCase()}`;
        const baseUrl = this.configService.get('QR_BASE_URL', 'https://uzbektour.uz/ai');
        const deepLinkUrl = `${baseUrl}/${shortCode}`;
        const svgContent = await QRCode.toString(deepLinkUrl, {
            type: 'svg',
            errorCorrectionLevel: 'H',
            margin: 2,
            color: { dark: '#0B4F6C', light: '#FFFFFF' },
        });
        const qr = this.qrRepo.create({
            placeId,
            code: shortCode,
            deepLinkUrl,
            svgContent,
        });
        return this.qrRepo.save(qr);
    }
    async findByCode(code) {
        const qr = await this.qrRepo.findOne({
            where: { code, isActive: true },
            relations: ['place', 'place.category', 'place.region'],
        });
        if (!qr)
            throw new common_1.NotFoundException("QR-kod topilmadi yoki faol emas");
        await this.qrRepo.update(qr.id, {
            scanCount: qr.scanCount + 1,
            lastScannedAt: new Date(),
        });
        return qr;
    }
    async regenerateSvg(id) {
        const qr = await this.qrRepo.findOne({ where: { id } });
        if (!qr)
            throw new common_1.NotFoundException('QR-kod topilmadi');
        const svgContent = await QRCode.toString(qr.deepLinkUrl, {
            type: 'svg',
            errorCorrectionLevel: 'H',
            margin: 2,
            color: { dark: '#0B4F6C', light: '#FFFFFF' },
        });
        await this.qrRepo.update(id, { svgContent });
        return { ...qr, svgContent };
    }
    async getStats(placeId) {
        const qr = await this.qrRepo.findOne({ where: { placeId } });
        if (!qr)
            throw new common_1.NotFoundException('Bu joy uchun QR-kod mavjud emas');
        return { scanCount: qr.scanCount, lastScannedAt: qr.lastScannedAt, code: qr.code };
    }
};
exports.QrCodesService = QrCodesService;
exports.QrCodesService = QrCodesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(qrcode_entity_1.QrCode)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        config_1.ConfigService])
], QrCodesService);
//# sourceMappingURL=qrcodes.service.js.map