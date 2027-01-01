import { IsInt, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class SearchUsersDto {
  @IsString()
  companyId: string;

  @IsString()
  userNameOrEmail: string;
}
