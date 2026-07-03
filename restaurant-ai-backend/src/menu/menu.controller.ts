import {
    Body,
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Post,
  } from '@nestjs/common';
  
  import { MenuService } from './menu.service';
  import { CreateMenuDto } from './dto/create-menu.dto';
  
  @Controller('menu')
  export class MenuController {
    constructor(
      private readonly menuService: MenuService,
    ) {}
  
    @Post()
    create(
      @Body() createMenuDto: CreateMenuDto,
    ) {
      return this.menuService.create(
        createMenuDto,
      );
    }
  
    @Get()
    findAll() {
      return this.menuService.findAll();
    }
  
    @Get('restaurant/:id')
    findByRestaurant(
      @Param('id', ParseIntPipe)
      id: number,
    ) {
      return this.menuService.findByRestaurant(id);
    }
  }