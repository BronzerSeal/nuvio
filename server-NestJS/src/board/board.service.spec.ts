import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { BoardService } from './board.service.js';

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

  it('creates a board for a company member', async () => {
    prismaMock.companyMember.findUnique.mockResolvedValue({ role: 'member' });
    const board = { id: 'board-1' };
    prismaMock.board.create.mockResolvedValue(board);

    await expect(
      service.createBoard('user-1', {
        name: 'Board',
        companyId: 'company-1',
      }),
    ).resolves.toBe(board);

    expect(prismaMock.board.create).toHaveBeenCalledWith({
      data: { name: 'Board', companyId: 'company-1' },
    });
  });

  it('does not let a regular member delete a board', async () => {
    prismaMock.board.findUnique.mockResolvedValue({
      id: 'board-1',
      companyId: 'company-1',
    });
    prismaMock.companyMember.findUnique.mockResolvedValue({ role: 'member' });

    await expect(
      service.deleteBoard('user-1', 'board-1'),
    ).rejects.toThrow('No access');

    expect(prismaMock.board.delete).not.toHaveBeenCalled();
  });
});
