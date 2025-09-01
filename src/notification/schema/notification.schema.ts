// notification.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type NotificationDocument = Notification & Document;


export enum NotificationType {
  TASK_ASSIGNED = 'task_assigned',
  TASK_UPDATED = 'task_updated',
  TASK_COMPLETED = 'task_completed',
  TASK_DELETED = "TASK_DELETED"
}

@Schema({ timestamps: true })
export class Notification {
  // Tableau d'utilisateurs destinataires
  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], required: true })
  responsible: Types.ObjectId[];

  @Prop({ type: String, enum: NotificationType, required: true })
  type: NotificationType;

  @Prop({ type: String, required: true })
  message: string;

  @Prop({ type: Boolean, default: false })
  isRead: boolean;

  @Prop({ type: Types.ObjectId, ref: 'Task' })
  task?: Types.ObjectId;
}

export const NotificationSchema = SchemaFactory.createForClass(Notification);

