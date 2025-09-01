import { IsString, IsNotEmpty } from 'class-validator';

export class CreatePersoDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  firstname: string;
}
