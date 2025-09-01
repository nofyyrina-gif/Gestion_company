import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ArrayNotEmpty, IsEnum, IsMongoId, IsNotEmpty, IsOptional, IsString, IsBoolean } from 'class-validator';
import { NotificationType } from '../schema/notification.schema';

export class CreateNotificationDto {
  @ApiProperty({
    description: 'Liste des utilisateurs destinataires',
    type: [String],
    example: ['64bfc6d1a0f2e8b1a3d4e2c1', '64bfc6d1a0f2e8b1a3d4e2c2'],
  })
  @IsArray({ message: 'Le champ users doit être un tableau' })
  @ArrayNotEmpty({ message: 'Le tableau des utilisateurs ne peut pas être vide' })
  @IsMongoId({ each: true, message: 'Chaque utilisateur doit être un ObjectId valide' })
  responsible: string[];

  @ApiProperty({
    description: 'Type de notification',
    enum: NotificationType,
    example: NotificationType.TASK_ASSIGNED,
  })
  @IsEnum(NotificationType, { message: 'Type de notification invalide' })
  type: NotificationType;

  @ApiProperty({
    description: 'Message de la notification',
    example: 'Vous avez été assigné à la tâche : Développement API',
  })
  @IsString({ message: 'Le message doit être une chaîne de caractères' })
  @IsNotEmpty({ message: 'Le message est obligatoire' })
  message: string;

  @ApiProperty({
    description: 'Statut de lecture de la notification',
    example: false,
    required: false,
  })
  @IsOptional()
  @IsBoolean({ message: 'Le champ isRead doit être un booléen' })
  isRead?: boolean;

  @ApiProperty({
    description: 'ID de la tâche associée (optionnel)',
    example: '64bfc6d1a0f2e8b1a3d4e2d3',
    required: false,
  })
  @IsOptional()
  @IsMongoId({ message: 'task doit être un ObjectId valide' })
  task?: string;
}

