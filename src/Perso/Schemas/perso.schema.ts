import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PersoDocument = Perso & Document;

@Schema({ timestamps: true })
export class Perso {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  firstname: string;
}

export const PersoSchema = SchemaFactory.createForClass(Perso);
