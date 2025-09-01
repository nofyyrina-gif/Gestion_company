
import { PartialType } from '@nestjs/mapped-types';
import { IsOptional } from 'class-validator';
import { CreateLeaveRequestDto } from './create-leave-request.dto';

export class UpdateLeaveRequestDto extends PartialType(CreateLeaveRequestDto) {



    name?: string;
  manager?: string

}
