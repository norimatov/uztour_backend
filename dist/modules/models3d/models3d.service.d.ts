import { Repository } from 'typeorm';
import { Model3D } from './entities/model3d.entity';
import { CreateModel3DDto } from './dto/create-model3d.dto';
import { Place } from '@app/modules/places/entities/place.entity';
export declare class Models3dService {
    private modelsRepo;
    private placesRepo;
    constructor(modelsRepo: Repository<Model3D>, placesRepo: Repository<Place>);
    create(dto: CreateModel3DDto): Promise<Model3D>;
    findByPlace(placeId: string): Promise<Model3D[]>;
    findOne(id: string): Promise<Model3D>;
    findAllFeatured(limit?: number): Promise<Model3D[]>;
}
