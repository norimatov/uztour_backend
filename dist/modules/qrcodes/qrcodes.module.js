"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QrCodesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const qrcode_entity_1 = require("./entities/qrcode.entity");
const region_entity_1 = require("../regions/entities/region.entity");
const qrcodes_service_1 = require("./qrcodes.service");
const qrcodes_controller_1 = require("./qrcodes.controller");
const place_created_listener_1 = require("./place-created.listener");
let QrCodesModule = class QrCodesModule {
};
exports.QrCodesModule = QrCodesModule;
exports.QrCodesModule = QrCodesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([qrcode_entity_1.QrCode, region_entity_1.RegionEntity])],
        controllers: [qrcodes_controller_1.QrCodesController],
        providers: [qrcodes_service_1.QrCodesService, place_created_listener_1.PlaceCreatedListener],
        exports: [qrcodes_service_1.QrCodesService],
    })
], QrCodesModule);
//# sourceMappingURL=qrcodes.module.js.map