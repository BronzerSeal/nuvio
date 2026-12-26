import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';

import { PrismaService } from '../prisma/prisma.service.js';
import { CompanyRoles } from '../generated/prisma/enums.js';
import { COMPANY_ROLES_KEY } from '../decorators/company-roles.decorator.js';

@Injectable()
export class CompanyRole implements CanActivate {
  constructor(
    private readonly prisma: PrismaService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const roles = this.reflector.getAllAndOverride<CompanyRoles[]>(
      COMPANY_ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!roles?.length) {
      throw new ForbiddenException('No roles configured');
    }

    const request = context.switchToHttp().getRequest<Request>();

    const userId = request.user.id;
    const companyId = request.params.companyId as string;

    const member = await this.prisma.companyMember.findUnique({
      where: {
        userId_companyId: {
          userId,
          companyId,
        },
      },
    });

    if (!member || !roles.includes(member.role)) {
      throw new ForbiddenException('No access');
    }

    return true;
  }
}
