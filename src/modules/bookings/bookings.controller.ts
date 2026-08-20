import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { CurrentUser } from '@app/common/decorators/current-user.decorator';
import { Public } from '@app/common/decorators/public.decorator';
import { Roles } from '@app/common/decorators/roles.decorator';
import { RolesGuard } from '@app/common/guards/roles.guard';
import { UserRole } from '@app/common/enums';

@ApiTags('Bookings')
@ApiBearerAuth()
@Controller('bookings')
export class BookingsController {
  constructor(private bookingsService: BookingsService) {}

  @Post()
  @ApiOperation({ summary: 'Muzey/kafe/mehmonxonadan joy band qilish' })
  create(@Body() dto: CreateBookingDto, @CurrentUser() user) {
    return this.bookingsService.create(dto, user.id);
  }

  @Get('mine')
  @ApiOperation({ summary: 'Mening bronlarim' })
  findMine(@CurrentUser() user) {
    return this.bookingsService.findMine(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Bitta bron haqida maʼlumot' })
  findOne(@Param('id') id: string, @CurrentUser() user) {
    return this.bookingsService.findOne(id, user.id);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Bronni bekor qilish' })
  cancel(@Param('id') id: string, @CurrentUser() user, @Body('reason') reason?: string) {
    return this.bookingsService.cancel(id, user.id, reason);
  }

  @Public()
  @Get('confirm/:code')
  @ApiOperation({ summary: "Tasdiqlash kodi orqali bronni koʻrish (qabulxona uchun)" })
  findByCode(@Param('code') code: string) {
    return this.bookingsService.findByConfirmationCode(code);
  }

  @UseGuards(RolesGuard)
  @Roles(UserRole.BUSINESS_OWNER, UserRole.ADMIN, UserRole.MODERATOR)
  @Patch('confirm/:code/check-in')
  @ApiOperation({ summary: "Mehmonni joyida ro'yxatga olish (check-in)" })
  checkIn(@Param('code') code: string) {
    return this.bookingsService.checkIn(code);
  }

  @UseGuards(RolesGuard)
  @Roles(UserRole.BUSINESS_OWNER, UserRole.ADMIN)
  @Get('place/:placeId/all')
  @ApiOperation({ summary: "Joy egasi uchun - shu joyning barcha bronlari" })
  findForPlace(@Param('placeId') placeId: string, @CurrentUser() user) {
    return this.bookingsService.findForPlace(placeId, user.id);
  }
}
