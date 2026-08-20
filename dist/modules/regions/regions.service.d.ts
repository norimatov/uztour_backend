import { Repository } from 'typeorm';
import { RegionEntity } from './entities/region.entity';
export declare class RegionsService {
    private repo;
    constructor(repo: Repository<RegionEntity>);
    findAll(): Promise<RegionEntity[]>;
    findOne(id: string): Promise<RegionEntity>;
}
