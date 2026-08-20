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
var PlaceCreatedListener_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaceCreatedListener = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const qrcodes_service_1 = require("./qrcodes.service");
const region_entity_1 = require("../regions/entities/region.entity");
let PlaceCreatedListener = PlaceCreatedListener_1 = class PlaceCreatedListener {
    constructor(qrCodesService, regionsRepo) {
        this.qrCodesService = qrCodesService;
        this.regionsRepo = regionsRepo;
        this.logger = new common_1.Logger(PlaceCreatedListener_1.name);
    }
    async handlePlaceCreated(payload) {
        try {
            const region = await this.regionsRepo.findOne({ where: { id: payload.regionId } });
            const regionCode = region?.code || 'UZB';
            await this.qrCodesService.generateForPlace(payload.placeId, regionCode);
        }
        catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            this.logger.error(`QR avtomatik generatsiya qilinmadi: ${message}`);
        }
    }
};
exports.PlaceCreatedListener = PlaceCreatedListener;
__decorate([
    (0, event_emitter_1.OnEvent)('place.created'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PlaceCreatedListener.prototype, "handlePlaceCreated", null);
exports.PlaceCreatedListener = PlaceCreatedListener = PlaceCreatedListener_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(region_entity_1.RegionEntity)),
    __metadata("design:paramtypes", [qrcodes_service_1.QrCodesService,
        typeorm_2.Repository])
], PlaceCreatedListener);
//# sourceMappingURL=place-created.listener.js.map