import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersGateway } from './orders.gateway';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    private readonly ordersGateway: OrdersGateway,

  ) {}

  async create(createOrderDto: CreateOrderDto) {
    const order =
      this.orderRepository.create(
        createOrderDto,
      );
  
    const savedOrder =
      await this.orderRepository.save(order);
  
    this.ordersGateway.sendNewOrder(
      savedOrder,
    );
  
    return savedOrder;
  }

  async findAll() {
    return this.orderRepository.find({
      order: {
        createdOn: 'DESC',
      },
    });
  }

  async findByRestaurant(
    restaurantId: number,
  ) {
    return this.orderRepository.find({
      where: {
        restaurantId,
      },
      order: {
        createdOn: 'DESC',
      },
    });
  }

  async updateStatus(
    orderId: number,
    status: string,
  ) {
    await this.orderRepository.update(
      orderId,
      { status },
    );
  
    const updatedOrder =
      await this.orderRepository.findOne({
        where: { id: orderId },
      });
  
    this.ordersGateway.sendOrderStatusUpdate(
      updatedOrder,
    );
  
    return {
      message: 'Order status updated',
    };
  }
}