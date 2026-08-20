import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Model3D } from './entities/model3d.entity';
import { Place } from '@app/modules/places/entities/place.entity';
import { Models3dService } from './models3d.service';
import { Models3dController } from './models3d.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Model3D, Place])],
  controllers: [Models3dController],
  providers: [Models3dService],
  exports: [Models3dService],
})
export class Models3dModule {}
