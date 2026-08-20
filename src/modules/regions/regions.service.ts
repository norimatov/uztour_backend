import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegionEntity } from './entities/region.entity';

@Injectable()
export class RegionsService {
  constructor(@InjectRepository(RegionEntity) private repo: Repository<RegionEntity>) {}

  findAll() {
    // "name" JSONB ustuni boʻyicha saralash til-neytral va notoʻgʻri tartib beradi,
    // shuning uchun barqaror "code" boʻyicha saralaymiz.
    return this.repo.find({ order: { code: 'ASC' } });
  }

  async findOne(id: string) {
    const region = await this.repo.findOne({ where: { id } });
    if (!region) throw new NotFoundException('Viloyat topilmadi');
    return region;
  }
}
