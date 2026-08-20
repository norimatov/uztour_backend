import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import * as QRCode from 'qrcode';
import { v4 as uuid } from 'uuid';
import { QrCode } from './entities/qrcode.entity';

@Injectable()
export class QrCodesService {
  constructor(
    @InjectRepository(QrCode) private qrRepo: Repository<QrCode>,
    private configService: ConfigService,
  ) {}

  /**
   * Joy yaratilganda avtomatik chaqiriladi: unikal kod generatsiya qiladi,
   * SVG QR-rasm yasaydi va bazaga saqlaydi. Bosib chiqarish uchun tayyor.
   */
  async generateForPlace(placeId: string, regionCode: string): Promise<QrCode> {
    const shortCode = `${regionCode.slice(0, 3).toUpperCase()}-${uuid().slice(0, 6).toUpperCase()}`;
    const baseUrl = this.configService.get<string>('QR_BASE_URL', 'https://uzbektour.uz/ai');
    const deepLinkUrl = `${baseUrl}/${shortCode}`;

    const svgContent = await QRCode.toString(deepLinkUrl, {
      type: 'svg',
      errorCorrectionLevel: 'H', // yuqori xato tuzatish - bosilgan/eskirgan QRlar uchun
      margin: 2,
      color: { dark: '#0B4F6C', light: '#FFFFFF' }, // milliy koʻk rang
    });

    const qr = this.qrRepo.create({
      placeId,
      code: shortCode,
      deepLinkUrl,
      svgContent,
    });
    return this.qrRepo.save(qr);
  }

  async findByCode(code: string) {
    const qr = await this.qrRepo.findOne({
      where: { code, isActive: true },
      relations: ['place', 'place.category', 'place.region'],
    });
    if (!qr) throw new NotFoundException("QR-kod topilmadi yoki faol emas");

    // skanerlash statistikasi
    await this.qrRepo.update(qr.id, {
      scanCount: qr.scanCount + 1,
      lastScannedAt: new Date(),
    });

    return qr;
  }

  async regenerateSvg(id: string) {
    const qr = await this.qrRepo.findOne({ where: { id } });
    if (!qr) throw new NotFoundException('QR-kod topilmadi');

    const svgContent = await QRCode.toString(qr.deepLinkUrl, {
      type: 'svg',
      errorCorrectionLevel: 'H',
      margin: 2,
      color: { dark: '#0B4F6C', light: '#FFFFFF' },
    });
    await this.qrRepo.update(id, { svgContent });
    return { ...qr, svgContent };
  }

  async getStats(placeId: string) {
    const qr = await this.qrRepo.findOne({ where: { placeId } });
    if (!qr) throw new NotFoundException('Bu joy uchun QR-kod mavjud emas');
    return { scanCount: qr.scanCount, lastScannedAt: qr.lastScannedAt, code: qr.code };
  }
}
