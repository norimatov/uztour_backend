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
exports.Models3dService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const model3d_entity_1 = require("./entities/model3d.entity");
const place_entity_1 = require("../places/entities/place.entity");
let Models3dService = class Models3dService {
    constructor(modelsRepo, placesRepo) {
        this.modelsRepo = modelsRepo;
        this.placesRepo = placesRepo;
    }
    async create(dto) {
        const model = this.modelsRepo.create(dto);
        const saved = await this.modelsRepo.save(model);
        await this.placesRepo.update(dto.placeId, { has3DModel: true });
        return saved;
    }
    async findByPlace(placeId) {
        return this.modelsRepo.find({ where: { placeId, isActive: true } });
    }
    async findOne(id) {
        const model = await this.modelsRepo.findOne({ where: { id } });
        if (!model)
            throw new common_1.NotFoundException('3D maket topilmadi');
        this.modelsRepo.increment({ id }, 'viewsCount', 1).catch(() => undefined);
        return model;
    }
    async findAllFeatured(limit = 12) {
        return this.modelsRepo.find({
            where: { isActive: true },
            relations: ['place'],
            order: { viewsCount: 'DESC' },
            take: limit,
        });
    }
};
exports.Models3dService = Models3dService;
exports.Models3dService = Models3dService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(model3d_entity_1.Model3D)),
    __param(1, (0, typeorm_1.InjectRepository)(place_entity_1.Place)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], Models3dService);
//# sourceMappingURL=models3d.service.js.map