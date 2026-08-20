import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PlacesService } from './places.service';
import { CreatePlaceDto } from './dto/create-place.dto';
import { UpdatePlaceDto } from './dto/update-place.dto';
import { QueryPlacesDto } from './dto/query-places.dto';
import { Public } from '@app/common/decorators/public.decorator';
import { Roles } from '@app/common/decorators/roles.decorator';
import { RolesGuard } from '@app/common/guards/roles.guard';
import { CurrentUser } from '@app/common/decorators/current-user.decorator';
import { UserRole } from '@app/common/enums';

@ApiTags('Places')
@Controller('places')
export class PlacesController {
  constructor(private placesService: PlacesService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Joylarni qidirish/filtrlash (muzey, kafe, mehmonxona...)' })
  findAll(@Query() query: QueryPlacesDto) {
    return this.placesService.findAll(query);
  }

  @Public()
  @Get('featured')
  @ApiOperation({ summary: 'Bosh sahifa uchun tanlangan joylar' })
  findFeatured(@Query('limit') limit?: number) {
    return this.placesService.findFeatured(limit);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Bitta joy haqida toʻliq maʼlumot' })
  findOne(@Param('id') id: string) {
    return this.placesService.findOne(id);
  }

  @Public()
  @Get(':id/nearby')
  @ApiOperation({ summary: 'Yaqin atrofdagi joylar' })
  findNearby(@Param('id') id: string, @Query('limit') limit?: number) {
    return this.placesService.findNearby(id, limit);
  }

  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles(UserRole.BUSINESS_OWNER, UserRole.ADMIN, UserRole.MODERATOR)
  @Post()
  @ApiOperation({ summary: 'Yangi joy qoʻshish (biznes egasi/admin)' })
  create(@Body() dto: CreatePlaceDto, @CurrentUser() user) {
    return this.placesService.create(dto, user.id);
  }

  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles(UserRole.BUSINESS_OWNER, UserRole.ADMIN, UserRole.MODERATOR)
  @Patch(':id')
  @ApiOperation({ summary: 'Joyni tahrirlash' })
  update(@Param('id') id: string, @Body() dto: UpdatePlaceDto) {
    return this.placesService.update(id, dto);
  }

  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR)
  @Delete(':id')
  @ApiOperation({ summary: 'Joyni oʻchirish' })
  remove(@Param('id') id: string) {
    return this.placesService.remove(id);
  }
}
