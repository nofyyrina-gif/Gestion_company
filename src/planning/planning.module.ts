import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PlanningService } from './planning.service';
import { PlanningController } from './planning.controller';
import { Planning, PlanningSchema } from './schema/planning.schema';
import { User, UserSchema } from 'src/user/schemas/user.schema';
import { UserIdMiddleware } from '../middlewares/user-id.middleware'; // adapte le chemin si nécessaire
import { PlanningGateway } from './planning.gateway';


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Planning.name, schema: PlanningSchema },
      { name: User.name, schema: UserSchema }
    ]),
  ],
  controllers: [PlanningController],
  providers: [PlanningService, PlanningGateway],
})
export class PlanningModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(UserIdMiddleware)
      .forRoutes('planning'); // applique sur toutes les routes du planning
  }
}
