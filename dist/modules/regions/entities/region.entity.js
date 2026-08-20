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
exports.RegionEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("../../../common/entities/base.entity");
const enums_1 = require("../../../common/enums");
const place_entity_1 = require("../../places/entities/place.entity");
const event_entity_1 = require("../../events/entities/event.entity");
let RegionEntity = class RegionEntity extends base_entity_1.BaseEntity {
};
exports.RegionEntity = RegionEntity;
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.Region, unique: true }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], RegionEntity.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], RegionEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], RegionEntity.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 7, nullable: true }),
    __metadata("design:type", Number)
], RegionEntity.prototype, "centerLat", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 7, nullable: true }),
    __metadata("design:type", Number)
], RegionEntity.prototype, "centerLng", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], RegionEntity.prototype, "coverImageUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], RegionEntity.prototype, "isAutonomousRepublic", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => place_entity_1.Place, (place) => place.region),
    __metadata("design:type", Array)
], RegionEntity.prototype, "places", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => event_entity_1.Event, (event) => event.region),
    __metadata("design:type", Array)
], RegionEntity.prototype, "events", void 0);
exports.RegionEntity = RegionEntity = __decorate([
    (0, typeorm_1.Entity)('regions')
], RegionEntity);
//# sourceMappingURL=region.entity.js.map