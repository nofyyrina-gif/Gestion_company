import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NotificationService } from './notification.service';
import { NotificationController } from './notification.controller';
import { NotificationSchema , Notification } from './schema/notification.schema';
import { User, UserSchema } from 'src/user/schemas/user.schema';
import { NotificationGateway } from './notification.gateway';

@Module({

  imports: [
    MongooseModule.forFeature([{ name: Notification.name, schema: NotificationSchema },
      { name: User.name, schema: UserSchema },]),
  ],
  controllers: [NotificationController],
  providers: [NotificationService, NotificationGateway],
})
export class NotificationModule {}
