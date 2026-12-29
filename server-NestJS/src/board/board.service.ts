import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBoarDto } from './dto/create-board.dto.js';
import { CompanyRoles } from '../generated/prisma/enums.js';

@Injectable()
export class BoardService {
  constructor(private readonly prisma: PrismaService) {}

  createBoard = async (userId: string, dto: CreateBoarDto) => {
    await this.requireCompanyRole(userId, dto.companyId, [
      CompanyRoles.owner,
      CompanyRoles.admin,
      CompanyRoles.member,
    ]);

    return this.prisma.board.create({
      data: dto,
    });
  };

  getAllBoards = async (companyId: string) => {
    return this.prisma.board.findMany({
      where: {
        companyId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  };

  getBoard = async (userId: string, companyId: string, boardId: string) => {
    const board = await this.prisma.board.findFirst({
      where: {
        id: boardId,
        companyId: companyId,
        company: {
          members: {
            some: {
              userId,
            },
          },
        },
      },
    });

    if (!board) {
      throw new NotFoundException({
        message: 'Board not found or access denied',
      });
    }

    return board;
  };

  deleteBoard = async (userId: string, boardId: string) => {
    const board = await this.prisma.board.findUnique({
      where: {
        id: boardId,
      },
      select: {
        id: true,
        companyId: true,
      },
    });

    if (!board) {
      throw new NotFoundException({
        message: 'Board not found',
      });
    }

    await this.requireCompanyRole(userId, board.companyId, [
      CompanyRoles.owner,
      CompanyRoles.admin,
    ]);

    await this.prisma.board.delete({
      where: {
        id: boardId,
      },
    });

    return {
      message: 'Board successfully deleted',
    };
  };

  boardTasks = async (userId: string, boardId: string) => {
    return this.prisma.task.findMany({
      where: {
        boardId,
        board: {
          company: {
            members: {
              some: { userId },
            },
          },
        },
      },
      include: {
        assignee: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
      orderBy: [{ status: 'asc' }, { position: 'asc' }],
    });
  };

  private async requireCompanyRole(
    userId: string,
    companyId: string,
    roles: CompanyRoles[],
  ) {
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
  }
}
