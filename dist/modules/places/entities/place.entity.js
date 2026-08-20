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
exports.Place = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("../../../common/entities/base.entity");
const enums_1 = require("../../../common/enums");
const category_entity_1 = require("../../categories/entities/category.entity");
const region_entity_1 = require("../../regions/entities/region.entity");
const user_entity_1 = require("../../users/entities/user.entity");
const review_entity_1 = require("../../reviews/entities/review.entity");
const qrcode_entity_1 = require("../../qrcodes/entities/qrcode.entity");
const model3d_entity_1 = require("../../models3d/entities/model3d.entity");
const booking_entity_1 = require("../../bookings/entities/booking.entity");
let Place = class Place extends base_entity_1.BaseEntity {
};
exports.Place = Place;
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], Place.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], Place.prototype, "shortDescription", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], Place.prototype, "fullDescription", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], Place.prototype, "history", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => category_entity_1.Category, (category) => category.places, { eager: true }),
    (0, typeorm_1.JoinColumn)({ name: 'category_id' }),
    __metadata("design:type", category_entity_1.Category)
], Place.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'category_id' }),
    __metadata("design:type", String)
], Place.prototype, "categoryId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => region_entity_1.RegionEntity, (region) => region.places, { eager: true }),
    (0, typeorm_1.JoinColumn)({ name: 'region_id' }),
    __metadata("design:type", region_entity_1.RegionEntity)
], Place.prototype, "region", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'region_id' }),
    __metadata("design:type", String)
], Place.prototype, "regionId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Place.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 7 }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", Number)
], Place.prototype, "latitude", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 7 }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", Number)
], Place.prototype, "longitude", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.PlaceStatus, default: enums_1.PlaceStatus.DRAFT }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], Place.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: enums_1.PriceLevel, default: enums_1.PriceLevel.MODERATE }),
    __metadata("design:type", String)
], Place.prototype, "priceLevel", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], Place.prototype, "ticketPriceInfo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: [] }),
    __metadata("design:type", Array)
], Place.prototype, "images", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Place.prototype, "coverImageUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], Place.prototype, "openingHours", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Place.prototype, "phoneNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Place.prototype, "website", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], Place.prototype, "socialLinks", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Place.prototype, "hasBooking", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Place.prototype, "has3DModel", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], Place.prototype, "capacity", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 3, scale: 2, default: 0 }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", Number)
], Place.prototype, "averageRating", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], Place.prototype, "reviewsCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], Place.prototype, "viewsCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Place.prototype, "isFeatured", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'owner_id' }),
    __metadata("design:type", user_entity_1.User)
], Place.prototype, "owner", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'owner_id', nullable: true }),
    __metadata("design:type", String)
], Place.prototype, "ownerId", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => qrcode_entity_1.QrCode, (qr) => qr.place),
    __metadata("design:type", qrcode_entity_1.QrCode)
], Place.prototype, "qrCode", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => model3d_entity_1.Model3D, (model) => model.place),
    __metadata("design:type", Array)
], Place.prototype, "models3d", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => review_entity_1.Review, (review) => review.place),
    __metadata("design:type", Array)
], Place.prototype, "reviews", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => booking_entity_1.Booking, (booking) => booking.place),
    __metadata("design:type", Array)
], Place.prototype, "bookings", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => Place),
    (0, typeorm_1.JoinTable)({
        name: 'place_nearby',
        joinColumn: { name: 'place_id' },
        inverseJoinColumn: { name: 'nearby_place_id' },
    }),
    __metadata("design:type", Array)
], Place.prototype, "nearbyPlaces", void 0);
exports.Place = Place = __decorate([
    (0, typeorm_1.Entity)('places'),
    (0, typeorm_1.Index)(['latitude', 'longitude'])
], Place);
//# sourceMappingURL=place.entity.js.map