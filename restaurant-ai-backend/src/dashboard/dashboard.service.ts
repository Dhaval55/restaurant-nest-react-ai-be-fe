import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from '../orders/entities/order.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  async getStats(restaurantId: number) {
    const totalOrders =
      await this.orderRepository.count({
        where: { restaurantId },
      });

    const pendingOrders =
      await this.orderRepository.count({
        where: {
          restaurantId,
          status: 'PENDING',
        },
      });

    const deliveredOrders =
      await this.orderRepository.count({
        where: {
          restaurantId,
          status: 'DELIVERED',
        },
      });

    const revenueResult =
      await this.orderRepository
        .createQueryBuilder('order')
        .select(
          'SUM(order.totalAmount)',
          'totalRevenue',
        )
        .where(
          'order.restaurantId = :restaurantId',
          { restaurantId },
        )
        .andWhere(
          'order.status = :status',
          { status: 'DELIVERED' },
        )
        .getRawOne();

    return {
      totalOrders,
      pendingOrders,
      deliveredOrders,
      totalRevenue:
        revenueResult?.totalRevenue || 0,
    };
  }

  async getTodayRevenue(
    restaurantId: number,
  ) {
    const result =
      await this.orderRepository
        .createQueryBuilder('order')
        .select(
          'SUM(order.totalAmount)',
          'todayRevenue',
        )
        .where(
          'order.restaurantId = :restaurantId',
          { restaurantId },
        )
        .andWhere(
          'DATE(order.createdOn) = CURRENT_DATE',
        )
        .andWhere(
          'order.status = :status',
          { status: 'DELIVERED' },
        )
        .getRawOne();
  
    return {
      todayRevenue:
        result?.todayRevenue || 0,
    };
  }

  async getTopItems(
    restaurantId: number,
  ) {
    const orders =
      await this.orderRepository.find({
        where: {
          restaurantId,
        },
      });
  
    const itemMap = {};
  
    orders.forEach((order) => {
      order.items.forEach((item) => {
        if (!itemMap[item.itemName]) {
          itemMap[item.itemName] = 0;
        }
  
        itemMap[item.itemName] +=
          item.quantity;
      });
    });
  
    return Object.entries(itemMap)
      .map(([itemName, quantity]) => ({
        itemName,
        quantity,
      }))
      .sort(
        (a: any, b: any) =>
          b.quantity - a.quantity,
      )
      .slice(0, 5);
  }

  async getPeakHours(
    restaurantId: number,
  ) {
    const result =
      await this.orderRepository
        .createQueryBuilder('order')
        .select(
          `EXTRACT(HOUR FROM order.createdOn)`,
          'hour',
        )
        .addSelect(
          'COUNT(*)',
          'orders',
        )
        .where(
          'order.restaurantId = :restaurantId',
          { restaurantId },
        )
        .groupBy('hour')
        .orderBy('orders', 'DESC')
        .getRawMany();
  
    return result;
  }
}