// create-planning.dto.ts
import { IsString, IsNotEmpty,Matches, IsMongoId,IsDateString, IsOptional,IsArray, IsIn } from 'class-validator';

export class CreatePlanningDto {
   // @IsDateString()
    //@IsOptional()  // la date n’est plus obligatoire
   // date?: string;
  
   @IsDateString()
   @IsNotEmpty()
   endDate: string;

   @IsDateString()
   @IsNotEmpty()
   sartDate: string;

   
   @IsNotEmpty()
   @IsString()
   name: string;
 
   @IsArray()
  @IsMongoId({ each: true })
  managerIds: string[];;

   @Matches(/^([0][1-9]|1[0-2]):[0-5][0-9] (AM|PM)$/, {
    message: 'L’heure doit être au format hh:mm AM/PM',
  })
  @IsOptional()
  startTime?: string;

  @Matches(/^([0][1-9]|1[0-2]):[0-5][0-9] (AM|PM)$/, {
    message: 'L’heure doit être au format hh:mm AM/PM',
  })
  @IsOptional()
  endTime?: string;

  @IsString()
  @IsOptional()
  typeTask?: string;

  @IsString()
  @IsOptional()
  place?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsIn(['planned', 'progress', 'completed', 'canceled'])
  @IsOptional()
  statut?: string;

  @IsIn(['low', 'medium', 'high'])
  @IsOptional()
  priority?: string;

  }
