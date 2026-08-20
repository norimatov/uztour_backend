import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QrCodesService } from './qrcodes.service';
import { RegionEntity } from '@app/modules/regions/entities/region.entity';

/**
 * "place.created" hodisasini tinglaydi va shu joy uchun avtomatik
 * QR-kod yaratadi. Bu PlacesModule bilan QrCodesModule orasida
 * toʻgʻridan-toʻgʻri bogʻliqlikni oldini oladi.
 */
@Injectable()
export class PlaceCreatedListener {
  private readonly logger = new Logger(PlaceCreatedListener.name);

  constructor(
    private qrCodesService: QrCodesService,
    @InjectRepository(RegionEntity) private regionsRepo: Repository<RegionEntity>,
  ) {}

  @OnEvent('place.created')
  async handlePlaceCreated(payload: { placeId: string; regionId: string }) {
    try {
      const region = await this.regionsRepo.findOne({ where: { id: payload.regionId } });
      const regionCode = region?.code || 'UZB';
      await this.qrCodesService.generateForPlace(payload.placeId, regionCode);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.error(`QR avtomatik generatsiya qilinmadi: ${message}`);
    }
  }
}
