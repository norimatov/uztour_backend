import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Model3D } from './entities/model3d.entity';
import { CreateModel3DDto } from './dto/create-model3d.dto';
import { Place } from '@app/modules/places/entities/place.entity';

@Injectable()
export class Models3dService {
  constructor(
    @InjectRepository(Model3D) private modelsRepo: Repository<Model3D>,
    @InjectRepository(Place) private placesRepo: Repository<Place>,
  ) {}

  async create(dto: CreateModel3DDto) {
    const model = this.modelsRepo.create(dto);
    const saved = await this.modelsRepo.save(model);
    // joydagi "has3DModel" flagini yangilaymiz - tez filtrlash uchun
    await this.placesRepo.update(dto.placeId, { has3DModel: true });
    return saved;
  }

  async findByPlace(placeId: string) {
    return this.modelsRepo.find({ where: { placeId, isActive: true } });
  }

  async findOne(id: string) {
    const model = await this.modelsRepo.findOne({ where: { id } });
    if (!model) throw new NotFoundException('3D maket topilmadi');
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
}
