import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Logger } from '@nestjs/common';
import {  Notification } from './schema/notification.schema';


@WebSocketGateway({
  cors: {
    origin: '*',
  },
})

export class NotificationGateway implements OnGatewayInit {

  @WebSocketServer() server: Server;
  private logger: Logger = new Logger(' notificationGateway');

  afterInit(server: Server) {
    this.logger.log('WebSocket initialisé');
  }

  // Méthodes pour émettre des événements
  notificationCreated(notification: Notification) {
    this.server.emit(' notificationCreated',  notification);
  }

 
}
