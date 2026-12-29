import { Test, TestingModule } from '@nestjs/testing';
import { BoardController } from './board.controller.js';
import { BoardService } from './board.service.js';
import { UserSession } from '@thallesp/nestjs-better-auth';
import { Board, Task } from '../generated/prisma/client.js';
import { v4 as uuidv4 } from 'uuid';
import { CompanyRole } from '../guards/companyRole.guard.js';

const session = {
  user: {
    id: 'user-123',
  },
} as UserSession;

const boards: Board[] = [
  { id: uuidv4(), createdAt: new Date(), name: '1', companyId: uuidv4() },
  { id: uuidv4(), createdAt: new Date(), name: '2', companyId: uuidv4() },
];

const tasks: Task[] = [
  {
    id: uuidv4(),
    createdAt: new Date(),
    title: 'Implement authentication',
    description: 'Add Google OAuth and email/password authentication',
    priority: 'high',
    status: 'inProgress',
    position: 1,
    dueDate: new Date('2027-01-15'),
    boardId: uuidv4(),
    assigneeId: uuidv4(),
    createdById: uuidv4(),
  },
];

const mockBoardService = {
  createBoard: vi.fn().mockResolvedValue(boards[0]),
  getCompanyBoards: vi.fn().mockResolvedValue(boards),
  getAllBoards: vi.fn().mockResolvedValue(boards),
  getCompanyBoard: vi.fn().mockResolvedValue(boards[0]),
  getBoard: vi.fn().mockResolvedValue(boards[0]),
  deleteBoard: vi.fn().mockResolvedValue({
    message: 'Board successfully deleted',
  }),
  boardTasks: vi.fn().mockResolvedValue(tasks),
};

describe('BoardController', () => {
  let controller: BoardController;
  let service: BoardService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BoardController],
      providers: [
        {
          provide: BoardService,
          useValue: mockBoardService,
        },
      ],
    })
      .overrideGuard(CompanyRole)
      .useValue({
        canActivate: vi.fn().mockReturnValue(true),
      })
      .compile();

    controller = module.get<BoardController>(BoardController);
    service = module.get<BoardService>(BoardService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a board', async () => {
    const companyId = uuidv4();

    const result = await controller.createBoard(session, {
      name: '1',
      companyId: companyId,
    });
    expect(result).toEqual(boards[0]);

    expect(service.createBoard).toHaveBeenCalledWith(session.user.id, {
      name: '1',
      companyId,
    });
  });

  it('should return all boards', async () => {
    const companyId = uuidv4();

    const result = await controller.getCompanyBoards(companyId);
    expect(result).toEqual(boards);

    expect(service.getAllBoards).toHaveBeenCalledWith(companyId);
  });

  it('should return board', async () => {
    const companyId = uuidv4();
    const boardId = uuidv4();

    const result = await controller.getCompanyBoard(
      session,
      companyId,
      boardId,
    );
    expect(result).toEqual(boards[0]);

    expect(service.getBoard).toHaveBeenCalledWith(
      session.user.id,
      companyId,
      boardId,
    );
  });

  it('should delete a board', async () => {
    const boardId = uuidv4();

    const result = await controller.deleteCompanyBoard(session, boardId);

    expect(result).toEqual({ message: 'Board successfully deleted' });

    expect(service.deleteBoard).toHaveBeenCalledWith(session.user.id, boardId);
  });

  it('should return board tasks', async () => {
    const boardId = uuidv4();
    const result = await controller.getBoardTasks(session, boardId);

    expect(result).toEqual(tasks);

    expect(service.boardTasks).toHaveBeenCalledWith(session.user.id, boardId);
  });
});
