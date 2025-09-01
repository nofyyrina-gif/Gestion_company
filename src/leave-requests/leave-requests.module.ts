import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LeaveRequestsService } from './leave-requests.service';
import { LeaveRequestsController } from './leave-requests.controller';
import { LeaveRequest, LeaveRequestSchema } from './schema/leave-request.schema';
import { UserIdMiddleware } from '../middlewares/user-id.middleware'; // adapte le chemin
import { User, UserSchema } from 'src/user/schemas/user.schema';
import { LeaveRequestsGateway } from './leave-requests.gateway';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: LeaveRequest.name, schema: LeaveRequestSchema },
      { name: User.name, schema: UserSchema }]),
  ],
  controllers: [LeaveRequestsController],
  providers: [LeaveRequestsService, LeaveRequestsGateway],
})
export class LeaveRequestsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(UserIdMiddleware)
      .forRoutes('leave-requests'); // applique le middleware sur toutes les routes du module
  }
}
