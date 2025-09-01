import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PersoController } from './perso.controller';
import { PersoService } from './perso.service';
import { Perso, PersoSchema } from './Schemas/perso.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Perso.name, schema: PersoSchema }])],
  controllers: [PersoController],
  providers: [PersoService],
})
export class PersoModule {}
