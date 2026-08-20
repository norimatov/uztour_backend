import { Controller, Get, Post, Delete, Patch, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReplyReviewDto } from './dto/reply-review.dto';
import { CurrentUser } from '@app/common/decorators/current-user.decorator';
import { Public } from '@app/common/decorators/public.decorator';
import { Roles } from '@app/common/decorators/roles.decorator';
import { RolesGuard } from '@app/common/guards/roles.guard';
import { UserRole } from '@app/common/enums';

@ApiTags('Reviews')
@Controller('reviews')
export class ReviewsController {
  constructor(private reviewsService: ReviewsService) {}

  @Public()
  @Get('place/:placeId')
  @ApiOperation({ summary: "Bitta joyning barcha sharhlari" })
  findForPlace(
    @Param('placeId') placeId: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.reviewsService.findForPlace(placeId, page, limit);
  }

  @ApiBearerAuth()
  @Post()
  @ApiOperation({ summary: 'Sharh qoldirish (1-5 yulduz + izoh)' })
  create(@Body() dto: CreateReviewDto, @CurrentUser() user) {
    return this.reviewsService.create(dto, user.id);
  }

  @ApiBearerAuth()
  @Delete(':id')
  @ApiOperation({ summary: "Oʻz sharhini oʻchirish" })
  remove(@Param('id') id: string, @CurrentUser() user) {
    return this.reviewsService.remove(id, user.id);
  }

  @ApiBearerAuth()
  @Post(':id/helpful')
  @ApiOperation({ summary: '"Foydali" deb belgilash' })
  markHelpful(@Param('id') id: string) {
    return this.reviewsService.markHelpful(id);
  }

  @ApiBearerAuth()
  @UseGuards(RolesGuard)
  @Roles(UserRole.BUSINESS_OWNER)
  @Patch(':id/reply')
  @ApiOperation({ summary: 'Joy egasi sharhga javob yozadi' })
  reply(@Param('id') id: string, @Body() dto: ReplyReviewDto, @CurrentUser() user) {
    return this.reviewsService.reply(id, dto, user.id);
  }
}
