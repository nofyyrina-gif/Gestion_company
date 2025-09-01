import { Injectable } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import {  NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { NotificationType ,NotificationDocument, Notification} from './schema/notification.schema';
import { User } from 'src/user/schemas/user.schema';
import { NotificationGateway } from './notification.gateway';


@Injectable()
export class NotificationService {
  remove(arg0: number) {
    throw new Error('Method not implemented.');
  }
  update(arg0: number, updateNotificationDto: UpdateNotificationDto) {
    throw new Error('Method not implemented.');
  }
  markAsRead(arg0: Types.ObjectId) {
    throw new Error('Method not implemented.');
  }
  constructor(
    @InjectModel(Notification.name) private readonly notificationModel: Model<NotificationDocument>,
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly notificationGateway: NotificationGateway,
   
  ) {} 
  async createNotification(
    responsibleIds: Types.ObjectId[],
    type: NotificationType,
    message: string,
    taskId?: Types.ObjectId,
  ): Promise<Notification> {
    const notification = new this.notificationModel({
      responsible: responsibleIds,
      type,
      message,
      task: taskId || null,
    });
    this.notificationGateway.notificationCreated(notification);
    return notification.save();
  }
  async getResponsibleNotification(userId: string){
    const notifications = await this.notificationModel
    .find({
      responsible: { $in: [userId] }
    })
    .populate('task')
    .sort({ createdAt: -1 })
    .exec();
    if(notifications.length === 0){
        throw new NotFoundException(
          'Aucun notification trouvé',
        );
      }
    return notifications
  }

  
}
