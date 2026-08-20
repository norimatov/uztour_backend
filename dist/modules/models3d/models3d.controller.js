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
exports.Models3dController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const models3d_service_1 = require("./models3d.service");
const create_model3d_dto_1 = require("./dto/create-model3d.dto");
const public_decorator_1 = require("../../common/decorators/public.decorator");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const roles_guard_1 = require("../../common/guards/roles.guard");
const enums_1 = require("../../common/enums");
let Models3dController = class Models3dController {
    constructor(modelsService) {
        this.modelsService = modelsService;
    }
    findFeatured(limit) {
        return this.modelsService.findAllFeatured(limit);
    }
    findByPlace(placeId) {
        return this.modelsService.findByPlace(placeId);
    }
    findOne(id) {
        return this.modelsService.findOne(id);
    }
    create(dto) {
        return this.modelsService.create(dto);
    }
};
exports.Models3dController = Models3dController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('featured'),
    (0, swagger_1.ApiOperation)({ summary: 'Eng koʻp koʻrilgan 3D maketlar' }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], Models3dController.prototype, "findFeatured", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('place/:placeId'),
    (0, swagger_1.ApiOperation)({ summary: 'Bitta joyning barcha 3D maketlari' }),
    __param(0, (0, common_1.Param)('placeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], Models3dController.prototype, "findByPlace", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: '3D maket maʼlumoti (.glb fayl manzili bilan)' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], Models3dController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(enums_1.UserRole.ADMIN, enums_1.UserRole.MODERATOR, enums_1.UserRole.BUSINESS_OWNER),
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Yangi 3D maket yuklash' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_model3d_dto_1.CreateModel3DDto]),
    __metadata("design:returntype", void 0)
], Models3dController.prototype, "create", null);
exports.Models3dController = Models3dController = __decorate([
    (0, swagger_1.ApiTags)('3D Models'),
    (0, common_1.Controller)('models3d'),
    __metadata("design:paramtypes", [models3d_service_1.Models3dService])
], Models3dController);
//# sourceMappingURL=models3d.controller.js.map