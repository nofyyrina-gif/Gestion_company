import { Controller, Get, Post, Body, Patch, Param, Delete, ParseArrayPipe, UseGuards } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { NotificationType } from './schema/notification.schema';
import { Types } from 'mongoose';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guard/roles.guard';

import { Roles } from 'src/auth/decorators/roles.decorator';
import { CurrentUserId } from 'src/common/decorators/current-user-id.decorator';

@Controller('notifications')
@UseGuards(JwtAuthGuard, RolesGuard)
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  
  @Roles('employee', 'manager')
  @Post()
  async createNotification(
    @Body('responsible', new ParseArrayPipe({ items: String }))
    responsibleIds: string[],
    @Body('type') type: NotificationType,
    @Body('message') message: string,
    @Body('taskId') taskId?: string,
  ) {
    return this.notificationService.createNotification(
      responsibleIds.map((id) => new Types.ObjectId(id)),
      type,
      message,
      taskId ? new Types.ObjectId(taskId) : undefined,
    );
  }
  @Roles('employee', 'manager')
  @Get('/responsible')
  async getNotificationResponsible( @CurrentUserId() userId: string,) {
    // console.log(userId)
    return this.notificationService.getResponsibleNotification(userId);
  }

  
  
}
