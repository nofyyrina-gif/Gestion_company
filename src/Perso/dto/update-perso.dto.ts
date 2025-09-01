import { PartialType } from '@nestjs/mapped-types';
import { CreatePersoDto } from './create-perso.dto';


export class UpdatePersoDto extends PartialType(CreatePersoDto) {}
