import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Menu } from './entities/menu.entity';
import { CreateMenuDto } from './dto/create-menu.dto';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(Menu)
    private readonly menuRepository: Repository<Menu>,
  ) {}

  async create(
    createMenuDto: CreateMenuDto,
  ) {
    const item = this.menuRepository.create(
      createMenuDto,
    );

    return this.menuRepository.save(item);
  }

  async findAll() {
    return this.menuRepository.find({
      order: {
        createdOn: 'DESC',
      },
    });
  }

  async findByRestaurant(
    restaurantId: number,
  ) {
    return this.menuRepository.find({
      where: {
        restaurantId,
      },
    });
  }
}