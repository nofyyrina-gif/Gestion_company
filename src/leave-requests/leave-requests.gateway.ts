import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Logger } from '@nestjs/common';
import { LeaveRequest } from './schema/leave-request.schema';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class LeaveRequestsGateway implements OnGatewayInit {
  @WebSocketServer() server: Server;
  private logger: Logger = new Logger('LeaveRequestGateway');

  afterInit(server: Server) {
    this.logger.log('WebSocket initialisé');
  }

  // Méthodes pour émettre des événements
  LeaveRequestsCreated(LeaveRequest: LeaveRequest) {
    this.server.emit('LeaveRequestCreated', LeaveRequest);
  }

  LeaveRequestsUpdated(LeaveRequest: LeaveRequest) {
    this.server.emit('LeaveRequestUpdated', LeaveRequest);
  }

  LeaveRequestsDeleted(LeaveRequestId: string) {
    this.server.emit('LeaveRequestDeleted', LeaveRequestId);
  }
}
