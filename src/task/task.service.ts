import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task, TaskDocument } from './schemas/task.schema';
import { User } from 'src/user/schemas/user.schema';
import { PaginationOptions } from 'src/interfaces/pagination-options.interface';
import { PaginationResult } from 'src/interfaces/pagination-result.interface';
import { TaskGateway } from './task.gateway';
import { NotificationDocument, Notification, NotificationType } from 'src/notification/schema/notification.schema';

@Injectable()
export class TaskService {
  constructor(
    @InjectModel(Task.name) private readonly taskModel: Model<TaskDocument>,
    @InjectModel(User.name) private readonly userModel: Model<User>,
    @InjectModel(Notification.name) private readonly notificationModel: Model<NotificationDocument>,
    private readonly taskGateway: TaskGateway,
  ) {}

  async create(userId: string, createTaskDto: CreateTaskDto): Promise<Task> {
    const user = await this.userModel.findById(userId);
    if (!user) throw new NotFoundException('Utilisateur introuvable');

    const task = await this.taskModel.create({
      ...createTaskDto,
      user: userId,
    });
    this.taskGateway.taskCreated(task);

    await this.notificationModel.create({
      type: NotificationType.TASK_ASSIGNED,
      message:`Vous avez été assigné à la tâche :  ${task.title} qui a été créer`,
      task: task._id,
      responsible: task.responsible
     })

    return task;
  }

  async findAllForUser(
    userId: string,
    paginationOptions: PaginationOptions = { page: 1, limit: 10 },
  ): Promise<PaginationResult<Task>> {
    const { page, limit } = paginationOptions;
    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
      this.taskModel
        .find({
          $or: [{ user: userId }, { responsible: userId }],
        })
        .populate('user', 'lastName firstName email')
        .populate('responsible', 'lastName firstName email')
        .skip(skip)
        .limit(limit)
        .exec(),
      this.taskModel
        .countDocuments({
          $or: [{ user: userId }, { responsible: userId }],
        })
        .exec(),
    ]);

    return {
      data: tasks,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
  async findOneForUser(taskId: string, userId: string): Promise<Task> {
    // console.log(userId);
    const task = await this.taskModel
      .findOne({
        _id: taskId,
        $or: [{ user: userId }, { responsible: userId }],
      })
      .populate('user', 'lastName firstName email')
      .populate('responsible', 'lastName firstName email')
      .exec();

    if (!task) {
      throw new NotFoundException('Tâche non trouvée ou accès non autorisé.');
    }
    return task;
  }
  async update(
    taskId: string,
    userId: string,
    updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    console.log(userId);
    const task = await this.taskModel
      .findOneAndUpdate(
        {
          _id: taskId,
          user: userId,
        },
        { $set: updateTaskDto },
        { new: true, runValidators: true },
      )
      .populate('user', 'lastName firstName email')
      .populate('responsible', 'lastName firstName email')
      .exec();

    if (!task) {
      throw new ForbiddenException('Vous n’avez pas accès à cette tâche.');
    }

      await this.notificationModel.findOneAndUpdate({task: task._id}, {
      type: NotificationType.TASK_UPDATED,
      message:`Vous avez été assigné à la tâche :  ${task.title} et à été mise à jour`,
      task: task._id,
      responsible: task.responsible
     })
    this.taskGateway.taskUpdated(task);
    return task;
  }
  async remove(taskId: string, userId: string): Promise<{ message: string }> {
    const deletedTask = await this.taskModel
      .findOneAndDelete({
        _id: taskId,
        user: userId,
      })
      .populate('responsible', 'lastName firstName email')
      .exec();
  
    if (!deletedTask) {
      throw new ForbiddenException(
        'Suppression interdite : tâche non trouvée ou accès refusé.',
      );
    }
  
    // Création de la notification
    await this.notificationModel.create({
      type: NotificationType.TASK_DELETED,
      message: `La tâche "${deletedTask.title}" a été supprimée.`,
      task: deletedTask._id,
      responsible: deletedTask.responsible,
    });
  
    // Envoi via WebSocket
    this.taskGateway.taskDeleted(taskId);
  
    return { message: 'Tâche supprimée avec succès.' };
  }
  
}
