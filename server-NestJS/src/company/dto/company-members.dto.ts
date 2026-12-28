import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CompanyMembersDto {
  @IsString()
  companyId: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number;

  @IsString()
  @IsOptional()
  cursorId?: string;
}
