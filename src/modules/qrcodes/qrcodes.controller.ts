import { Controller, Get, Post, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { QrCodesService } from './qrcodes.service';
import { Public } from '@app/common/decorators/public.decorator';
import { Roles } from '@app/common/decorators/roles.decorator';
import { RolesGuard } from '@app/common/guards/roles.guard';
import { UserRole } from '@app/common/enums';

@ApiTags('QR Codes')
@Controller('qr')
export class QrCodesController {
  constructor(private qrService: QrCodesService) {}

  @Public()
  @Get(':code')
  @ApiOperation({ summary: "QR-kodni skanerlaganda joy va AI-suhbat maʼlumotini olish" })
  scan(@Param('code') code: string) {
    return this.qrService.findByCode(code);
  }

  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR, UserRole.BUSINESS_OWNER)
  @Post(':id/regenerate')
  @ApiOperation({ summary: 'QR-kod SVG rasmini qayta generatsiya qilish' })
  regenerate(@Param('id') id: string) {
    return this.qrService.regenerateSvg(id);
  }

  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR, UserRole.BUSINESS_OWNER)
  @Get('place/:placeId/stats')
  @ApiOperation({ summary: 'QR skanerlash statistikasi' })
  stats(@Param('placeId') placeId: string) {
    return this.qrService.getStats(placeId);
  }
}
