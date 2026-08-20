import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Models3dService } from './models3d.service';
import { CreateModel3DDto } from './dto/create-model3d.dto';
import { Public } from '@app/common/decorators/public.decorator';
import { Roles } from '@app/common/decorators/roles.decorator';
import { RolesGuard } from '@app/common/guards/roles.guard';
import { UserRole } from '@app/common/enums';

@ApiTags('3D Models')
@Controller('models3d')
export class Models3dController {
  constructor(private modelsService: Models3dService) {}

  @Public()
  @Get('featured')
  @ApiOperation({ summary: 'Eng koʻp koʻrilgan 3D maketlar' })
  findFeatured(@Query('limit') limit?: number) {
    return this.modelsService.findAllFeatured(limit);
  }

  @Public()
  @Get('place/:placeId')
  @ApiOperation({ summary: 'Bitta joyning barcha 3D maketlari' })
  findByPlace(@Param('placeId') placeId: string) {
    return this.modelsService.findByPlace(placeId);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: '3D maket maʼlumoti (.glb fayl manzili bilan)' })
  findOne(@Param('id') id: string) {
    return this.modelsService.findOne(id);
  }

  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR, UserRole.BUSINESS_OWNER)
  @Post()
  @ApiOperation({ summary: 'Yangi 3D maket yuklash' })
  create(@Body() dto: CreateModel3DDto) {
    return this.modelsService.create(dto);
  }
}
