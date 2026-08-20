import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { QueryEventsDto } from './dto/query-events.dto';
import { Public } from '@app/common/decorators/public.decorator';
import { Roles } from '@app/common/decorators/roles.decorator';
import { RolesGuard } from '@app/common/guards/roles.guard';
import { UserRole } from '@app/common/enums';

@ApiTags('Events')
@Controller('events')
export class EventsController {
  constructor(private eventsService: EventsService) {}

  @Public()
  @Get()
  @ApiOperation({
    summary: 'Tadbirlar roʻyxati (festival, konsert, koʻrgazma)',
    description: "Qoraqalpogʻiston tadbirlarini koʻrish uchun: ?regionCode=karakalpakstan",
  })
  findAll(@Query() query: QueryEventsDto) {
    return this.eventsService.findAll(query);
  }

  @Public()
  @Get('upcoming')
  @ApiOperation({ summary: 'Yaqinlashib kelayotgan tadbirlar' })
  findUpcoming(@Query('limit') limit?: number) {
    return this.eventsService.findUpcoming(limit);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eventsService.findOne(id);
  }

  @Public()
  @Post(':id/interested')
  @ApiOperation({ summary: '"Qiziqaman" belgisini bosish' })
  markInterested(@Param('id') id: string) {
    return this.eventsService.markInterested(id);
  }

  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MODERATOR)
  @Post()
  @ApiOperation({ summary: 'Yangi tadbir qoʻshish' })
  create(@Body() dto: CreateEventDto) {
    return this.eventsService.create(dto);
  }
}
