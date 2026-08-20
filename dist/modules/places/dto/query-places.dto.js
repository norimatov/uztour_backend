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
exports.QueryPlacesDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const enums_1 = require("../../../common/enums");
class QueryPlacesDto {
}
exports.QueryPlacesDto = QueryPlacesDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Matn boʻyicha qidiruv (nomi, tavsifi)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QueryPlacesDto.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.PlaceType, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(enums_1.PlaceType),
    __metadata("design:type", String)
], QueryPlacesDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], QueryPlacesDto.prototype, "regionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.PriceLevel, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(enums_1.PriceLevel),
    __metadata("design:type", String)
], QueryPlacesDto.prototype, "priceLevel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Foydalanuvchi kengligi - yaqin joylarni topish uchun' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], QueryPlacesDto.prototype, "lat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Foydalanuvchi uzunligi' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], QueryPlacesDto.prototype, "lng", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, default: 5, description: 'Radius (km) - lat/lng bilan birga' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.1),
    (0, class_validator_1.Max)(200),
    __metadata("design:type", Number)
], QueryPlacesDto.prototype, "radiusKm", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, default: 1 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], QueryPlacesDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, default: 20 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], QueryPlacesDto.prototype, "limit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.Language, required: false, description: 'Javob tili' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(enums_1.Language),
    __metadata("design:type", String)
], QueryPlacesDto.prototype, "lang", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Faqat 3D maketi bor joylar' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryPlacesDto.prototype, "has3DModel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Faqat bron qilish mumkin boʻlgan joylar' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryPlacesDto.prototype, "hasBooking", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        enum: ['rating', 'distance', 'newest', 'popular'],
        default: 'rating',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QueryPlacesDto.prototype, "sortBy", void 0);
//# sourceMappingURL=query-places.dto.js.map