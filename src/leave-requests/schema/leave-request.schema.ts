import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class LeaveRequest extends Document {

   

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'TypeConge', required: true })
  leaveTypeId: Types.ObjectId;

  @Prop({ type: Date, required: true })
  startDate: Date;

  @Prop({ type: Date, required: true })
  endDate: Date;

  @Prop({ type: String })
  reason: string;

  @Prop({ required: false })
  employeeName: string;
  
 

  @Prop({ type: String, enum: ['pending', 'approved', 'rejected'], default: 'approved' })
  status: string;

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] })
  managerIds: string[];
}  

export const LeaveRequestSchema = SchemaFactory.createForClass(LeaveRequest);
export type LeaveRequestDocument = LeaveRequest & Document;


