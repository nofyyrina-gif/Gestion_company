import { IsString, IsNotEmpty, IsDateString, IsArray, IsMongoId } from 'class-validator';

export class CreateLeaveRequestDto {
  @IsMongoId()
  @IsNotEmpty()
  leaveTypeId: string; // ID du type de congé, pas le nom

  @IsDateString()
  @IsNotEmpty()
  startDate: string;

  @IsDateString()
  @IsNotEmpty()
  endDate: string;

  @IsString()
  reason: string;

  @IsArray()
  @IsMongoId({ each: true })
  managerIds: string[];

  name: string;
  manager?: string;

}
