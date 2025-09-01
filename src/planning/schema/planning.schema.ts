import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Planning extends Document {

  @Prop({ required: true })
  name: string;

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] })
  managerIds: string[];
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Date, default: () => new Date() })
  date: Date;
  
  @Prop({ type: Date, required: true })
  endDate: Date;

  @Prop({ type: Date, required: true })
  startDate: Date;
  
  @Prop({ type: String })
  startTime: string; // ex: "08:30 AM"

  @Prop({ type: String })
  endTime: string; // ex: "12:00 PM"

  @Prop({ type: String })
  typetask: string;

  @Prop({ type: String })
  place: string;

  @Prop({ type: String })
  description: string;

  @Prop({ type: String, enum: ['planned', 'progress', 'completed', 'canceled'], default: 'planned' })
  statut: string;

  @Prop({ type: String, enum: ['low', 'medium', 'high'], default: 'medium' })
  priority: string;
}

export const PlanningSchema = SchemaFactory.createForClass(Planning);
export type PlanningDocument = Planning & Document;
