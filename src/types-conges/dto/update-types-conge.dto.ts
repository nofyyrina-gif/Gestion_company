import { PartialType } from '@nestjs/mapped-types';
import { CreateTypeCongeDto } from './create-types-conge.dto';

export class UpdateTypeCongeDto extends PartialType(CreateTypeCongeDto) {}
