import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Logger } from '@nestjs/common';
import { Planning } from './schema/planning.schema';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class PlanningGateway implements OnGatewayInit {
  @WebSocketServer() server: Server;
  private logger: Logger = new Logger('PlanningGateway');

  afterInit(server: Server) {
    this.logger.log('WebSocket initialisé');
  }

  // Méthodes pour émettre des événements
  planningCreated(planning: Planning) {
    this.server.emit('planningCreated', planning);
  }
  
  planningUpdated(planning: Planning) {
    this.server.emit('planningUpdated', planning);
  }
  
planningDeleted(planning: Planning) {
  this.server.emit('planningDeleted', planning);
}


}
