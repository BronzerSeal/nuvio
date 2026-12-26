import { SetMetadata } from '@nestjs/common';
import { CompanyRoles as CompanyRoleType } from '../generated/prisma/enums.js';

export const COMPANY_ROLES_KEY = 'company_roles';

export const CompanyRoles = (...roles: CompanyRoleType[]) =>
  SetMetadata(COMPANY_ROLES_KEY, roles);
