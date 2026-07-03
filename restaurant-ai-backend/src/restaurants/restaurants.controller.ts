import {
    Body,
    Controller,
    Get,
    Post,
  } from '@nestjs/common';
  
  import { RestaurantsService } from './restaurants.service';
  import { CreateRestaurantDto } from './dto/create-restaurant.dto';
  
  @Controller('restaurants')
  export class RestaurantsController {
    constructor(
      private readonly restaurantsService: RestaurantsService,
    ) {}
  
    @Post()
    create(
      @Body()
      createRestaurantDto: CreateRestaurantDto,
    ) {
      return this.restaurantsService.create(
        createRestaurantDto,
      );
    }
  
    @Get()
    findAll() {
      return this.restaurantsService.findAll();
    }
  }