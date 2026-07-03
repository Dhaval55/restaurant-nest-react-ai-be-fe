import {
    Injectable,
    OnModuleInit,
  } from '@nestjs/common';
  
  import TelegramBot from 'node-telegram-bot-api';
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository } from 'typeorm';
  
  import { Menu } from '../menu/entities/menu.entity';
  import { Order } from '../orders/entities/order.entity';
  
  @Injectable()
  export class TelegramService
    implements OnModuleInit
  {
    private bot: TelegramBot;
  
    constructor(
      @InjectRepository(Menu)
      private readonly menuRepository: Repository<Menu>,
  
      @InjectRepository(Order)
      private readonly orderRepository: Repository<Order>,
    ) {}
  
    onModuleInit() {
      const token =
        process.env.TELEGRAM_BOT_TOKEN;
  
      if (!token) {
        throw new Error(
          'TELEGRAM_BOT_TOKEN missing',
        );
      }
  
      this.bot = new TelegramBot(token, {
        polling: true,
      });
  
      this.bot.on(
        'message',
        async (msg) => {
          const chatId = msg.chat.id;
          const text = msg.text;
  
          if (!text) return;
  
          await this.processOrder(
            chatId,
            text,
            msg.from?.first_name ||
              'Telegram User',
          );
        },
      );
  
      console.log(
        'Telegram Bot Started',
      );
    }
  
    async processOrder(
      chatId: number,
      text: string,
      customerName: string,
    ) {
      // Demo purpose - Restaurant ID 1
      const restaurantId = 1;
  
      const menuItems =
        await this.menuRepository.find({
          where: {
            restaurantId,
            isAvailable: true,
          },
        });
  
      const lines = text
        .split('\n')
        .map((line) => line.trim());
  
      const orderedItems: any[] = [];
      let totalAmount = 0;
  
      for (const line of lines) {
        const match =
          line.match(/^(\d+)\s+(.*)$/);
  
        if (!match) continue;
  
        const quantity = Number(match[1]);
        const itemName = match[2];
  
        const menuItem = menuItems.find(
          (item) =>
            item.itemName
              .toLowerCase()
              .trim() ===
            itemName.toLowerCase().trim(),
        );
  
        if (!menuItem) continue;
  
        orderedItems.push({
          itemName: menuItem.itemName,
          quantity,
          price: Number(menuItem.price),
        });
  
        totalAmount +=
          Number(menuItem.price) *
          quantity;
      }
  
      if (orderedItems.length === 0) {
        await this.bot.sendMessage(
          chatId,
          '❌ No valid menu items found.',
        );
  
        return;
      }
  
      const order =
        this.orderRepository.create({
          customerName,
          customerMobile: 'TELEGRAM',
          restaurantId,
          items: orderedItems,
          totalAmount,
          status: 'PENDING',
        });
  
      await this.orderRepository.save(
        order,
      );
  
      let response =
        '✅ Order Confirmed\n\n';
  
      orderedItems.forEach((item) => {
        response += `${item.quantity} x ${
          item.itemName
        } - ₹${
          item.quantity * item.price
        }\n`;
      });
  
      response += `\n💰 Total Amount: ₹${totalAmount}`;
  
      await this.bot.sendMessage(
        chatId,
        response,
      );
    }
  }