import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CompanyMembersDto {
  @IsString()
  companyId: string;

  @IsString()
  @IsOptional()
  limit: string;

  @IsString()
  @IsOptional()
  cursorId?: string;
}
