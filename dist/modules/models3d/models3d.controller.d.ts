import { Models3dService } from './models3d.service';
import { CreateModel3DDto } from './dto/create-model3d.dto';
export declare class Models3dController {
    private modelsService;
    constructor(modelsService: Models3dService);
    findFeatured(limit?: number): Promise<import("./entities/model3d.entity").Model3D[]>;
    findByPlace(placeId: string): Promise<import("./entities/model3d.entity").Model3D[]>;
    findOne(id: string): Promise<import("./entities/model3d.entity").Model3D>;
    create(dto: CreateModel3DDto): Promise<import("./entities/model3d.entity").Model3D>;
}
