import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AiAssistantController } from './ai-assistant.controller';
import { AiAssistantService } from './ai-assistant.service';

import { Menu } from '../menu/entities/menu.entity';
import { Order } from '../orders/entities/order.entity';
import { OrdersGateway } from '../orders/orders.gateway';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Menu,
      Order,
    ]),
  ],
  controllers: [AiAssistantController],
  providers: [
    AiAssistantService,
    OrdersGateway,
  ],
})
export class AiAssistantModule {}