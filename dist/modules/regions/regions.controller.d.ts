import { RegionsService } from './regions.service';
export declare class RegionsController {
    private service;
    constructor(service: RegionsService);
    findAll(): Promise<import("./entities/region.entity").RegionEntity[]>;
    findOne(id: string): Promise<import("./entities/region.entity").RegionEntity>;
}
