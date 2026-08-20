import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { RegionsService } from './regions.service';
import { Public } from '@app/common/decorators/public.decorator';

@ApiTags('Regions')
@Controller('regions')
export class RegionsController {
  constructor(private service: RegionsService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: "Barcha viloyatlar (Qoraqalpogʻiston bilan birga)" })
  findAll() {
    return this.service.findAll();
  }

  @Public()
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
