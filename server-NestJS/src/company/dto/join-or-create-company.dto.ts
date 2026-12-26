import { IsOptional, IsString, MinLength } from 'class-validator';

export class CreateOrJoinCompanyDto {
  @IsString()
  @MinLength(1)
  companyName: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsString()
  logo: string;
}
