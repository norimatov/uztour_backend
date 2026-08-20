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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateModel3DDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const enums_1 = require("../../../common/enums");
class CreateModel3DDto {
}
exports.CreateModel3DDto = CreateModel3DDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateModel3DDto.prototype, "placeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: { uz: 'Registon maydoni maketi', en: '3D model of Registan Square' } }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateModel3DDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.Model3DType }),
    (0, class_validator_1.IsEnum)(enums_1.Model3DType),
    __metadata("design:type", String)
], CreateModel3DDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '.glb fayl manzili (CDN)' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateModel3DDto.prototype, "modelUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateModel3DDto.prototype, "thumbnailUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateModel3DDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateModel3DDto.prototype, "fileSizeBytes", void 0);
//# sourceMappingURL=create-model3d.dto.js.map