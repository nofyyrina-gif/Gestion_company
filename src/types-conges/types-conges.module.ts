import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TypeCongeService } from './types-conges.service';
import { TypeCongeController } from './types-conges.controller';
import { TypeConge, TypeCongeSchema } from './schema/types-conge.schema';


@Module({
  imports: [MongooseModule.forFeature([{ name: TypeConge.name, schema: TypeCongeSchema }])],
  controllers: [TypeCongeController],
  providers: [TypeCongeService],
})
export class TypeCongeModule {}
