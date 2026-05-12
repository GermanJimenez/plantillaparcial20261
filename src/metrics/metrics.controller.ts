import { Controller, Get, Query } from '@nestjs/common';
import { CpmQueryDto } from './dto/cpm-query.dto';
import { EngagementQueryDto } from './dto/engagement-query.dto';

@Controller('metrics')
export class MetricsController {
  @Get('engagement')
  getEngagement(@Query() query: EngagementQueryDto) {
    const totalInteractions = query.likes + query.comments;
    const result = (totalInteractions / query.followers) * 100;

    return {
      result,
      engagementRate: result,
    };
  }

  @Get('cpm')
  getCpm(@Query() query: CpmQueryDto) {
    const result = (query.cost / query.impressions) * 1000;

    return {
      result,
      cpm: result,
    };
  }
}
