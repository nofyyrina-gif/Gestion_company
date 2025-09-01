import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Logger } from '@nestjs/common';
import { Message } from './schema/message.schema';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class MessageGateway implements OnGatewayInit {
  @WebSocketServer() server: Server;
  private logger: Logger = new Logger('messageGateway');

  afterInit(server: Server) {
    this.logger.log('WebSocket initialisé');
  }

  // Méthodes pour émettre des événements
  messageCreated(message: Message) {
    this.server.emit('messageCreated', message);
  }

  messageUpdated(message: Message) {
    this.server.emit('messageUpdated', message);
  }

  messageDeleted(message: string) {
    this.server.emit('messageDeleted', message);
  }
}
