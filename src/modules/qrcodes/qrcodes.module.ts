import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QrCode } from './entities/qrcode.entity';
import { RegionEntity } from '@app/modules/regions/entities/region.entity';
import { QrCodesService } from './qrcodes.service';
import { QrCodesController } from './qrcodes.controller';
import { PlaceCreatedListener } from './place-created.listener';

@Module({
  imports: [TypeOrmModule.forFeature([QrCode, RegionEntity])],
  controllers: [QrCodesController],
  providers: [QrCodesService, PlaceCreatedListener],
  exports: [QrCodesService],
})
export class QrCodesModule {}
