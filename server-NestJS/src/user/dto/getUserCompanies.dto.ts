import { IsInt, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class GetUserCompaniesDto {
  @Type(() => Number)
  @IsInt()
  @IsOptional()
  @Min(1)
  limit: number;
}
