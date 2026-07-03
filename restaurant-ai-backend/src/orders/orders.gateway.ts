import {
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';

import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class OrdersGateway {
  @WebSocketServer()
  server: Server;

  sendNewOrder(order: any) {
    this.server.emit('newOrder', order);
  }

  sendOrderStatusUpdate(order: any) {
    this.server.emit(
      'orderStatusUpdated',
      order,
    );
  }
}