import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Get,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateOrJoinCompanyDto } from './dto/join-or-create-company.dto.js';
import { CompanyMembersDto } from './dto/company-members.dto.js';
import { CreateMemberDto } from './dto/create-member.dto.js';
import { GetCompanyTasksDto } from './dto/get-company-members.dto.js';

@Injectable()
export class CompanyService {
  constructor(private readonly prisma: PrismaService) {}

  async joinOrCreate(userId: string, dto: CreateOrJoinCompanyDto) {
    const { companyName: name, description, logo } = dto;
    const companyName = name.trim().toLowerCase();

    const isUniqueCompany = await this.prisma.company.findUnique({
      where: {
        name: companyName,
      },
    });

    if (!isUniqueCompany) {
      const company = await this.prisma.company.create({
        data: {
          name: companyName,
          plan: description,
          logo,
        },
      });

      //COMPANY TIMELINE && AVAILABILITY && CHAT && VisualBoard
      await this.prisma.timeline.create({
        data: {
          companyId: company.id,
        },
      });

      await this.prisma.availability.create({
        data: {
          companyId: company.id,
        },
      });

      await this.prisma.chat.create({
        data: {
          companyId: company.id,
        },
      });

      await this.prisma.visualBoard.create({
        data: {
          companyId: company.id,
        },
      });

      return this.prisma.companyMember.create({
        data: {
          role: 'owner',
          userId,
          companyId: company.id,
        },
      });
    } else {
      const existingMember = await this.prisma.companyMember.findUnique({
        where: {
          userId_companyId: {
            userId,
            companyId: isUniqueCompany.id,
          },
        },
      });

      if (!existingMember) {
        return this.prisma.companyMember.create({
          data: {
            role: 'member',
            userId,
            companyId: isUniqueCompany.id,
          },
        });
      }

      throw new ConflictException('User already in company');
    }
  }

  getUserCompanies(userId: string) {
    return this.prisma.company.findMany({
      where: {
        members: {
          some: {
            userId,
          },
        },
      },
    });
  }

  getCompanyMembers = async (userId: string, dto: CompanyMembersDto) => {
    const { companyId, limit, cursorId } = dto;

    const hasAccess = await this.prisma.company.findFirst({
      where: {
        id: companyId,
        members: {
          some: { userId },
        },
      },
    });

    if (!hasAccess) {
      throw new ForbiddenException('No access');
    }

    const take = limit ? Number(limit) : 10;

    const memberships = await this.prisma.companyMember.findMany({
      where: {
        companyId,
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            image: true,
            id: true,
            bio: true,
          },
        },
      },
      take: take + 1,
      skip: cursorId ? 1 : undefined,

      cursor: cursorId ? { id: cursorId } : undefined,

      orderBy: {
        id: 'desc',
      },
    });

    const hasNextPage = memberships.length > take;

    const data = hasNextPage ? memberships.slice(0, -1) : memberships;

    const lastItem = data[data.length - 1];

    return {
      data,
      nextCursor: lastItem ? lastItem.id : null,
      hasNextPage,
    };
  };

  createMembership = async (companyId: string, dto: CreateMemberDto) => {
    const { memberId, memberRole } = dto;

    // await requireCompanyRole(userId, companyId, ['owner', 'admin']);

    const existingMember = await this.prisma.companyMember.findFirst({
      where: {
        companyId,
        userId: memberId,
      },
    });

    if (existingMember) {
      throw new ConflictException('User is already a member');
    }

    return this.prisma.companyMember.create({
      data: {
        role: memberRole,
        userId: memberId,
        companyId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
            bio: true,
          },
        },
      },
    });
  };

  deleteMembership = async (
    userId: string,
    companyId: string,
    memberId: string,
  ) => {
    if (memberId === userId) {
      throw new BadRequestException('You cannot remove yourself');
    }

    return this.prisma.companyMember.delete({
      where: {
        userId_companyId: {
          userId: memberId,
          companyId,
        },
      },
    });
  };

  getTasks = async (companyId: string, query: GetCompanyTasksDto) => {
    const { limit, cursorId } = query;

    const take = Number.isFinite(Number(limit)) ? Number(limit) : 50;

    const tasks = await this.prisma.task.findMany({
      where: {
        board: {
          companyId,
        },
      },

      include: {
        assignee: {
          select: {
            id: true,
            name: true,
            image: true,
            email: true,
          },
        },
        board: {
          select: {
            id: true,
            name: true,
          },
        },
      },

      take: take + 1,
      skip: cursorId ? 1 : undefined,

      cursor: cursorId ? { id: cursorId } : undefined,

      orderBy: {
        id: 'desc',
      },
    });

    const hasNextPage = tasks.length > take;

    const data = hasNextPage ? tasks.slice(0, -1) : tasks;

    const lastItem = data[data.length - 1];

    return {
      data,
      nextCursor: lastItem ? lastItem.id : null,
      hasNextPage,
    };
  };

  getTasksCount = async (companyId: string) => {
    return this.prisma.task.count({
      where: {
        board: {
          companyId,
        },
      },
    });
  };

  getTimeline = async (companyId: string) => {
    // await requireCompanyRole(userId, companyId, ["owner", "admin", "member"]);

    const timeline = await this.prisma.timeline.findUnique({
      where: { companyId },
    });

    if (!timeline) {
      throw new BadRequestException('Timeline not found');
    }

    return timeline;
  };

  getAvailability = async (companyId: string) => {
    const availability = await this.prisma.availability.findUnique({
      where: { companyId },
    });

    if (!availability) {
      throw new BadRequestException('Availability not found');
    }

    return availability;
  };
}
