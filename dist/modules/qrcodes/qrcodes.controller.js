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
exports.QrCodesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const qrcodes_service_1 = require("./qrcodes.service");
const public_decorator_1 = require("../../common/decorators/public.decorator");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const roles_guard_1 = require("../../common/guards/roles.guard");
const enums_1 = require("../../common/enums");
let QrCodesController = class QrCodesController {
    constructor(qrService) {
        this.qrService = qrService;
    }
    scan(code) {
        return this.qrService.findByCode(code);
    }
    regenerate(id) {
        return this.qrService.regenerateSvg(id);
    }
    stats(placeId) {
        return this.qrService.getStats(placeId);
    }
};
exports.QrCodesController = QrCodesController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(':code'),
    (0, swagger_1.ApiOperation)({ summary: "QR-kodni skanerlaganda joy va AI-suhbat maʼlumotini olish" }),
    __param(0, (0, common_1.Param)('code')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], QrCodesController.prototype, "scan", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(enums_1.UserRole.ADMIN, enums_1.UserRole.MODERATOR, enums_1.UserRole.BUSINESS_OWNER),
    (0, common_1.Post)(':id/regenerate'),
    (0, swagger_1.ApiOperation)({ summary: 'QR-kod SVG rasmini qayta generatsiya qilish' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], QrCodesController.prototype, "regenerate", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(enums_1.UserRole.ADMIN, enums_1.UserRole.MODERATOR, enums_1.UserRole.BUSINESS_OWNER),
    (0, common_1.Get)('place/:placeId/stats'),
    (0, swagger_1.ApiOperation)({ summary: 'QR skanerlash statistikasi' }),
    __param(0, (0, common_1.Param)('placeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], QrCodesController.prototype, "stats", null);
exports.QrCodesController = QrCodesController = __decorate([
    (0, swagger_1.ApiTags)('QR Codes'),
    (0, common_1.Controller)('qr'),
    __metadata("design:paramtypes", [qrcodes_service_1.QrCodesService])
], QrCodesController);
//# sourceMappingURL=qrcodes.controller.js.map