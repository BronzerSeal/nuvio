import { Test, TestingModule } from '@nestjs/testing';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { BoardService } from './board.service.js';
import { CompanyRoles } from '../generated/prisma/enums.js';

describe('BoardService', () => {
  let service: BoardService;

  const prismaMock = {
    board: {
      create: vi.fn(),
      findMany: vi.fn(),
      findFirst: vi.fn(),
      findUnique: vi.fn(),
      delete: vi.fn(),
    },
    companyMember: {
      findUnique: vi.fn(),
    },
    task: {
      findMany: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BoardService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<BoardService>(BoardService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // CREATE BOARD

  it('creates a board for a company member', async () => {
    const dto = {
      name: 'Board',
      companyId: 'company-1',
    };

    const board = { id: 'board-1', ...dto };

    prismaMock.companyMember.findUnique.mockResolvedValue({
      role: CompanyRoles.member,
    });

    prismaMock.board.create.mockResolvedValue(board);

    await expect(service.createBoard('user-1', dto)).resolves.toBe(board);

    expect(prismaMock.companyMember.findUnique).toHaveBeenCalledWith({
      where: {
        userId_companyId: {
          userId: 'user-1',
          companyId: 'company-1',
        },
      },
    });

    expect(prismaMock.board.create).toHaveBeenCalledWith({
      data: dto,
    });
  });

  it('does not create a board for a non-member', async () => {
    prismaMock.companyMember.findUnique.mockResolvedValue(null);

    await expect(
      service.createBoard('user-1', {
        name: 'Board',
        companyId: 'company-1',
      }),
    ).rejects.toThrow(ForbiddenException);

    expect(prismaMock.board.create).not.toHaveBeenCalled();
  });

  // GET ALL BOARDS

  it('returns all company boards', async () => {
    const boards = [
      { id: 'board-1', name: 'Board 1' },
      { id: 'board-2', name: 'Board 2' },
    ];

    prismaMock.board.findMany.mockResolvedValue(boards);

    await expect(service.getAllBoards('company-1')).resolves.toBe(boards);

    expect(prismaMock.board.findMany).toHaveBeenCalledWith({
      where: {
        companyId: 'company-1',
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  });

  // GET BOARD

  it('returns a board for a company member', async () => {
    const board = { id: 'board-1', name: 'Board' };

    prismaMock.board.findFirst.mockResolvedValue(board);

    await expect(
      service.getBoard('user-1', 'company-1', 'board-1'),
    ).resolves.toBe(board);

    expect(prismaMock.board.findFirst).toHaveBeenCalledWith({
      where: {
        id: 'board-1',
        companyId: 'company-1',
        company: {
          members: {
            some: {
              userId: 'user-1',
            },
          },
        },
      },
    });
  });

  it('throws NotFoundException when board does not exist or access is denied', async () => {
    prismaMock.board.findFirst.mockResolvedValue(null);

    await expect(
      service.getBoard('user-1', 'company-1', 'board-1'),
    ).rejects.toThrow(NotFoundException);
  });

  // DELETE BOARD

  it('deletes a board for an admin', async () => {
    prismaMock.board.findUnique.mockResolvedValue({
      id: 'board-1',
      companyId: 'company-1',
    });

    prismaMock.companyMember.findUnique.mockResolvedValue({
      role: CompanyRoles.admin,
    });

    prismaMock.board.delete.mockResolvedValue({
      id: 'board-1',
    });

    await expect(service.deleteBoard('user-1', 'board-1')).resolves.toEqual({
      message: 'Board successfully deleted',
    });

    expect(prismaMock.board.delete).toHaveBeenCalledWith({
      where: {
        id: 'board-1',
      },
    });
  });

  it('throws NotFoundException when deleting a non-existing board', async () => {
    prismaMock.board.findUnique.mockResolvedValue(null);

    await expect(service.deleteBoard('user-1', 'board-1')).rejects.toThrow(
      NotFoundException,
    );

    expect(prismaMock.companyMember.findUnique).not.toHaveBeenCalled();
    expect(prismaMock.board.delete).not.toHaveBeenCalled();
  });

  it('does not let a regular member delete a board', async () => {
    prismaMock.board.findUnique.mockResolvedValue({
      id: 'board-1',
      companyId: 'company-1',
    });

    prismaMock.companyMember.findUnique.mockResolvedValue({
      role: CompanyRoles.member,
    });

    await expect(service.deleteBoard('user-1', 'board-1')).rejects.toThrow(
      ForbiddenException,
    );

    expect(prismaMock.board.delete).not.toHaveBeenCalled();
  });

  // BOARD TASKS

  it('returns board tasks for a company member', async () => {
    const tasks = [
      { id: 'task-1', title: 'Task 1', boardId: 'board-1' },
      { id: 'task-2', title: 'Task 2', boardId: 'board-1' },
    ];

    prismaMock.task.findMany.mockResolvedValue(tasks);

    await expect(service.boardTasks('user-1', 'board-1')).resolves.toBe(tasks);

    expect(prismaMock.task.findMany).toHaveBeenCalledWith({
      where: {
        boardId: 'board-1',
        board: {
          company: {
            members: {
              some: {
                userId: 'user-1',
              },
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
  });

  it('returns an empty array when there are no board tasks', async () => {
    prismaMock.task.findMany.mockResolvedValue([]);

    await expect(service.boardTasks('user-1', 'board-1')).resolves.toEqual([]);
  });
});
