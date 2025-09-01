import { IsString, IsBoolean, IsOptional, IsNumber, Min } from 'class-validator';
export class CreateTypeCongeDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  ispaid?: boolean;

  @IsOptional()
  @IsNumber()
  @Min(0)
  Maxduration?: number;
}
