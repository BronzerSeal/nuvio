import { IsEnum, IsOptional, IsString } from 'class-validator';
import { CompanyRoles } from '../../generated/prisma/enums.js';

export class CreateMemberDto {
  @IsString()
  memberId: string;

  @IsOptional()
  @IsEnum(CompanyRoles)
  memberRole: CompanyRoles = CompanyRoles.member;
}
