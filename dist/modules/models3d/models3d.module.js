"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Models3dModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const model3d_entity_1 = require("./entities/model3d.entity");
const place_entity_1 = require("../places/entities/place.entity");
const models3d_service_1 = require("./models3d.service");
const models3d_controller_1 = require("./models3d.controller");
let Models3dModule = class Models3dModule {
};
exports.Models3dModule = Models3dModule;
exports.Models3dModule = Models3dModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([model3d_entity_1.Model3D, place_entity_1.Place])],
        controllers: [models3d_controller_1.Models3dController],
        providers: [models3d_service_1.Models3dService],
        exports: [models3d_service_1.Models3dService],
    })
], Models3dModule);
//# sourceMappingURL=models3d.module.js.map