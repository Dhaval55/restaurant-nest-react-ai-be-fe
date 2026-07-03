import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TelegramService } from './telegram.service';
import { Menu } from '../menu/entities/menu.entity';
import { Order } from '../orders/entities/order.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Menu,
      Order,
    ]),
  ],
  providers: [TelegramService],
})
export class TelegramModule {}