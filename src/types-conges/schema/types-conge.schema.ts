import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TypeCongeDocument = TypeConge & Document;

@Schema({ timestamps: true })
export class TypeConge {
  @Prop()
  name: string;

  @Prop()
  description?: string;

  @Prop({ default: true })
  ispaid: boolean;

  @Prop()
  Maxduration?: number;
}
export const TypeCongeSchema = SchemaFactory.createForClass(TypeConge);
TypeCongeSchema.index({ nom: 1 });

