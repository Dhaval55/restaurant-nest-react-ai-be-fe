import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Menu } from '../menu/entities/menu.entity';
import { Order } from '../orders/entities/order.entity';
import { OrdersGateway } from '../orders/orders.gateway';
import { AiOrderDto } from './dto/ai-order.dto';

@Injectable()
export class AiAssistantService {
  constructor(
    @InjectRepository(Menu)
    private readonly menuRepository: Repository<Menu>,

    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    private readonly ordersGateway: OrdersGateway,
  ) {}

  async createOrder(
    aiOrderDto: AiOrderDto,
  ) {
    const {
      message,
      customerName,
      customerMobile,
      restaurantId,
    } = aiOrderDto;

    const menuItems =
      await this.menuRepository.find({
        where: {
          restaurantId,
          isAvailable: true,
        },
      });

    const orderedItems: any[] = [];

    for (const menu of menuItems) {
      if (
        message
          .toLowerCase()
          .includes(
            menu.itemName.toLowerCase(),
          )
      ) {
        const quantityRegex =
          new RegExp(
            `(\\d+)\\s+${menu.itemName.toLowerCase()}`,
          );

        const quantityMatch =
          message
            .toLowerCase()
            .match(quantityRegex);

        const quantity = quantityMatch
          ? Number(quantityMatch[1])
          : 1;

        orderedItems.push({
          itemName: menu.itemName,
          quantity,
          price: Number(menu.price),
        });
      }
    }

    if (orderedItems.length === 0) {
      return {
        message:
          'No matching menu items found.',
      };
    }

    const totalAmount =
      orderedItems.reduce(
        (sum, item) =>
          sum +
          item.price * item.quantity,
        0,
      );

    const order =
      this.orderRepository.create({
        customerName,
        customerMobile,
        restaurantId,
        items: orderedItems,
        totalAmount,
        status: 'PENDING',
      });

    const savedOrder =
      await this.orderRepository.save(
        order,
      );

    this.ordersGateway.sendNewOrder(
      savedOrder,
    );

    return {
      message:
        'Order created successfully',
      order: savedOrder,
    };
  }
}