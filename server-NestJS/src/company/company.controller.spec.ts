import { Test, TestingModule } from '@nestjs/testing';
import { CompanyController } from './company.controller.js';
import { CompanyService } from './company.service.js';
import { Company, CompanyMember, Task } from '../generated/prisma/client.js';
import { vi } from 'vitest';
import { v4 as uuidv4 } from 'uuid';
import { UserSession } from '@thallesp/nestjs-better-auth';
import { CompanyRole } from '../guards/companyRole.guard.js';

const companies: Company[] = [
  { name: '1', id: uuidv4(), logo: 'block', plan: null, createdAt: new Date() },
  { name: '2', id: uuidv4(), logo: 'block', plan: null, createdAt: new Date() },
];

const memberships: CompanyMember[] = [
  {
    id: uuidv4(),
    createdAt: new Date(),
    role: 'member',
    userId: uuidv4(),
    companyId: uuidv4(),
  },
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

const session = {
  user: {
    id: 'user-123',
  },
} as UserSession;

const mockCompanyService = {
  getUserCompanies: vi.fn().mockResolvedValue(companies),
  getCompanyMembers: vi.fn().mockResolvedValue(memberships),
  createMembership: vi.fn().mockResolvedValue(memberships[0]),
  deleteMembership: vi.fn().mockResolvedValue(memberships[0]),
  getTasks: vi.fn().mockResolvedValue(tasks),
  getTasksCount: vi.fn().mockResolvedValue({
    backlog: 3,
    inProgress: 2,
    done: 5,
  }),
  getTimeline: vi.fn().mockResolvedValue([]),
  getAvailability: vi.fn().mockResolvedValue([]),
};

describe('CompanyController', () => {
  let controller: CompanyController;
  let service: CompanyService;

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CompanyController],
      providers: [
        {
          provide: CompanyService,
          useValue: mockCompanyService,
        },
      ],
    })
      .overrideGuard(CompanyRole)
      .useValue({
        canActivate: vi.fn().mockReturnValue(true),
      })
      .compile();

    controller = module.get<CompanyController>(CompanyController);
    service = module.get<CompanyService>(CompanyService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should show user companies', async () => {
    const result = await controller.getUserCompanies(session);
    expect(result).toEqual(companies);

    expect(service.getUserCompanies).toHaveBeenCalledWith(session.user.id);
  });

  it('should show company members', async () => {
    const companyId = uuidv4();

    const query = {
      limit: 10,
      cursorId: memberships[0].id,
    };

    const result = await controller.getCompanyMemberships(
      session,
      companyId,
      query,
    );

    expect(result).toEqual(memberships);

    expect(service.getCompanyMembers).toHaveBeenCalledOnce();
    expect(service.getCompanyMembers).toHaveBeenCalledWith(session.user.id, {
      companyId,
      ...query,
    });
  });

  it('should create a new membership', async () => {
    const companyId = uuidv4();

    const dto = {
      memberId: uuidv4(),
      memberRole: 'member' as const,
    };

    const result = await controller.createMembership(companyId, dto);
    expect(result).toEqual(memberships[0]);

    expect(service.createMembership).toHaveBeenCalledOnce();
    expect(service.createMembership).toHaveBeenCalledWith(companyId, dto);
  });

  it('should delete membership', async () => {
    const companyId = uuidv4();
    const memberId = uuidv4();

    const result = await controller.deleteMembership(
      session,
      companyId,
      memberId,
    );
    expect(result).toEqual(memberships[0]);

    expect(service.deleteMembership).toHaveBeenCalledOnce();
    expect(service.deleteMembership).toHaveBeenCalledWith(
      session.user.id,
      companyId,
      memberId,
    );
  });

  it('should show company tasks', async () => {
    const companyId = uuidv4();

    const query = {
      limit: 10,
      cursorId: tasks[0].id,
    };

    const result = await controller.getCompanyTasks(companyId, query);

    expect(result).toEqual(tasks);

    expect(service.getTasks).toHaveBeenCalledOnce();
    expect(service.getTasks).toHaveBeenCalledWith(companyId, query);
  });
  it('should return company tasks count', async () => {
    const companyId = uuidv4();

    const result = await controller.getCompanyTasksCount(companyId);

    expect(result).toEqual({
      backlog: 3,
      inProgress: 2,
      done: 5,
    });

    expect(service.getTasksCount).toHaveBeenCalledWith(companyId);
  });

  it('should return company timeline', async () => {
    const companyId = uuidv4();

    const result = await controller.getCompanyTimeline(companyId);

    expect(result).toEqual([]);

    expect(service.getTimeline).toHaveBeenCalledWith(companyId);
  });

  it('should return company availability', async () => {
    const companyId = uuidv4();

    const result = await controller.getCompanyAvailability(companyId);

    expect(result).toEqual([]);

    expect(service.getAvailability).toHaveBeenCalledWith(companyId);
  });
});
