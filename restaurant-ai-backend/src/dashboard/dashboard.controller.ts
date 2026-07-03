import {
    Controller,
    Get,
    Param,
    ParseIntPipe,
  } from '@nestjs/common';
  
  import { DashboardService } from './dashboard.service';
  
  @Controller('dashboard')
  export class DashboardController {
    constructor(
      private readonly dashboardService: DashboardService,
    ) {}
  
    @Get(':restaurantId')
    getStats(
      @Param('restaurantId', ParseIntPipe)
      restaurantId: number,
    ) {
      return this.dashboardService.getStats(
        restaurantId,
      );
    }

    @Get(
      'today-revenue/:restaurantId',
    )
    getTodayRevenue(
      @Param(
        'restaurantId',
        ParseIntPipe,
      )
      restaurantId: number,
    ) {
      return this.dashboardService.getTodayRevenue(
        restaurantId,
      );
    }
    
    @Get('top-items/:restaurantId')
    getTopItems(
      @Param(
        'restaurantId',
        ParseIntPipe,
      )
      restaurantId: number,
    ) {
      return this.dashboardService.getTopItems(
        restaurantId,
      );
    }
    
    @Get('peak-hours/:restaurantId')
    getPeakHours(
      @Param(
        'restaurantId',
        ParseIntPipe,
      )
      restaurantId: number,
    ) {
      return this.dashboardService.getPeakHours(
        restaurantId,
      );
    }
  }