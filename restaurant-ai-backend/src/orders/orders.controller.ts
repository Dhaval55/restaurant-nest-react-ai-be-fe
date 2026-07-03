import {
    Body,
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
  } from '@nestjs/common';
  
  import { OrdersService } from './orders.service';
  import { CreateOrderDto } from './dto/create-order.dto';
  
  @Controller('orders')
  export class OrdersController {
    constructor(
      private readonly ordersService: OrdersService,
    ) {}
  
    @Post()
    create(
      @Body() createOrderDto: CreateOrderDto,
    ) {
      return this.ordersService.create(
        createOrderDto,
      );
    }
  
    @Get()
    findAll() {
      return this.ordersService.findAll();
    }
  
    @Get('restaurant/:id')
    findByRestaurant(
      @Param('id', ParseIntPipe)
      id: number,
    ) {
      return this.ordersService.findByRestaurant(id);
    }
  
    @Patch(':id/status/:status')
    updateStatus(
      @Param('id', ParseIntPipe)
      id: number,
  
      @Param('status')
      status: string,
    ) {
      return this.ordersService.updateStatus(
        id,
        status,
      );
    }
  }