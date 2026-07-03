import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Restaurant } from './entities/restaurant.entity';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(Restaurant)
    private readonly restaurantRepository: Repository<Restaurant>,
  ) {}

  async create(
    createRestaurantDto: CreateRestaurantDto,
  ) {
    const restaurant =
      this.restaurantRepository.create(
        createRestaurantDto,
      );

    return this.restaurantRepository.save(
      restaurant,
    );
  }

  async findAll() {
    return this.restaurantRepository.find();
  }
}