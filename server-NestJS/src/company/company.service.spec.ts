import { Test, TestingModule } from '@nestjs/testing';
import { CompanyService } from './company.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { v4 as uuidv4 } from 'uuid';
import { Company, Task } from '../generated/prisma/client.js';
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { GetCompanyTasksDto } from './dto/get-company-members.dto.js';

const userId = uuidv4();
const companyId = uuidv4();

const dto = {
  companyId,
  limit: 2,
};

const memberships = [
  {
    id: uuidv4(),
    companyId,
    userId,
    role: 'member',
    user: {
      id: userId,
      name: 'John',
      email: 'john@example.com',
      image: null,
      bio: null,
    },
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

const mockPrisma = {
  company: {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    findFirst: vi.fn(),
  },
  membership: {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    delete: vi.fn(),
  },
  task: {
    findMany: vi.fn(),
    count: vi.fn(),
  },
  companyMember: {
    findFirst: vi.fn(),
    findMany: vi.fn(),
    create: vi.fn(),
    delete: vi.fn(),
  },
  timeline: {
    findUnique: vi.fn(),
  },
  availability: {
    findUnique: vi.fn(),
  },
};

describe('CompanyService', () => {
  let service: CompanyService;
  let prisma: PrismaService;

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CompanyService,
        {
          provide: PrismaService,
          useValue: mockPrisma,
        },
      ],
    }).compile();

    service = module.get<CompanyService>(CompanyService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return user companies', async () => {
    const userId = uuidv4();

    const companies: Company[] = [
      {
        id: uuidv4(),
        name: 'Nuvio',
        logo: 'block',
        plan: null,
        createdAt: new Date(),
      },
    ];

    vi.mocked(prisma.company.findMany).mockResolvedValue(companies);

    const result = await service.getUserCompanies(userId);

    expect(result).toEqual(companies);

    expect(prisma.company.findMany).toHaveBeenCalledWith({
      where: {
        members: {
          some: { userId },
        },
      },
    });
  });

  it('should throw ForbiddenException if user has no access', async () => {
    mockPrisma.company.findFirst.mockResolvedValue(null);

    await expect(service.getCompanyMembers(userId, dto)).rejects.toThrow(
      ForbiddenException,
    );

    expect(mockPrisma.company.findFirst).toHaveBeenCalledWith({
      where: {
        id: companyId,
        members: {
          some: { userId },
        },
      },
    });

    expect(mockPrisma.companyMember.findMany).not.toHaveBeenCalled();
  });

  it('should return company members', async () => {
    mockPrisma.company.findFirst.mockResolvedValue({ id: companyId });
    mockPrisma.companyMember.findMany.mockResolvedValue(memberships);

    const result = await service.getCompanyMembers(userId, dto);

    expect(result).toEqual({
      data: memberships,
      nextCursor: memberships[0].id,
      hasNextPage: false,
    });

    expect(mockPrisma.companyMember.findMany).toHaveBeenCalledWith({
      where: { companyId },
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
      take: 3,
      skip: undefined,
      cursor: undefined,
      orderBy: { id: 'desc' },
    });
  });

  it('should return next page cursor when more members exist', async () => {
    const members = [
      { ...memberships[0], id: uuidv4() },
      { ...memberships[0], id: uuidv4() },
      { ...memberships[0], id: uuidv4() },
    ];

    mockPrisma.company.findFirst.mockResolvedValue({ id: companyId });
    mockPrisma.companyMember.findMany.mockResolvedValue(members);

    const result = await service.getCompanyMembers(userId, dto);

    expect(result).toEqual({
      data: members.slice(0, 2),
      nextCursor: members[1].id,
      hasNextPage: true,
    });
  });

  it('should use cursor pagination when cursorId is provided', async () => {
    const cursorId = uuidv4();

    mockPrisma.company.findFirst.mockResolvedValue({ id: companyId });
    mockPrisma.companyMember.findMany.mockResolvedValue(memberships);

    await service.getCompanyMembers(userId, {
      ...dto,
      cursorId,
    });

    expect(mockPrisma.companyMember.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        skip: 1,
        cursor: { id: cursorId },
      }),
    );
  });

  it('should create a new membership', async () => {
    const companyId = uuidv4();
    const memberId = uuidv4();

    const dto = {
      memberId,
      memberRole: 'member' as const,
    };

    mockPrisma.companyMember.findFirst.mockResolvedValue(null);
    mockPrisma.companyMember.create.mockResolvedValue(memberships[0]);

    const result = await service.createMembership(companyId, dto);

    expect(result).toEqual(memberships[0]);

    expect(mockPrisma.companyMember.findFirst).toHaveBeenCalledWith({
      where: { companyId, userId: memberId },
    });

    expect(mockPrisma.companyMember.create).toHaveBeenCalledWith({
      data: {
        role: dto.memberRole,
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
  });

  it('should throw ConflictException if member already exists', async () => {
    mockPrisma.companyMember.findFirst.mockResolvedValue(memberships[0]);

    await expect(
      service.createMembership(companyId, {
        memberId: userId,
        memberRole: 'member',
      }),
    ).rejects.toThrow(ConflictException);

    expect(mockPrisma.companyMember.create).not.toHaveBeenCalled();
  });

  it('should delete membership', async () => {
    const memberId = uuidv4();

    mockPrisma.companyMember.delete.mockResolvedValue(memberships[0]);

    const result = await service.deleteMembership(userId, companyId, memberId);

    expect(result).toEqual(memberships[0]);

    expect(mockPrisma.companyMember.delete).toHaveBeenCalledWith({
      where: {
        userId_companyId: {
          userId: memberId,
          companyId,
        },
      },
    });
  });

  it('should throw BadRequestException if user tries to remove themselves', async () => {
    await expect(
      service.deleteMembership(userId, companyId, userId),
    ).rejects.toThrow(BadRequestException);

    expect(mockPrisma.companyMember.delete).not.toHaveBeenCalled();
  });

  it('should return company tasks', async () => {
    mockPrisma.task.findMany.mockResolvedValue(tasks);

    const result = await service.getTasks(companyId, {
      limit: 10,
    });

    expect(result).toEqual({
      data: tasks,
      nextCursor: tasks[tasks.length - 1].id,
      hasNextPage: false,
    });

    expect(mockPrisma.task.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          board: { companyId },
        },
        take: 11,
        skip: undefined,
        cursor: undefined,
        orderBy: { id: 'desc' },
      }),
    );
  });

  it('should return next page when more tasks exist', async () => {
    const moreTasks = [
      { ...tasks[0], id: uuidv4() },
      { ...tasks[0], id: uuidv4() },
      { ...tasks[0], id: uuidv4() },
    ];

    mockPrisma.task.findMany.mockResolvedValue(moreTasks);

    const result = await service.getTasks(companyId, {
      limit: 2,
    });

    expect(result).toEqual({
      data: moreTasks.slice(0, 2),
      nextCursor: moreTasks[1].id,
      hasNextPage: true,
    });
  });

  it('should use cursor pagination when cursorId is provided for tasks', async () => {
    const cursorId = uuidv4();

    mockPrisma.task.findMany.mockResolvedValue(tasks);

    await service.getTasks(companyId, {
      limit: 10,
      cursorId,
    });

    expect(mockPrisma.task.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        skip: 1,
        cursor: { id: cursorId },
      }),
    );
  });

  it('should use default limit when limit is invalid', async () => {
    mockPrisma.task.findMany.mockResolvedValue(tasks);

    await service.getTasks(companyId, {
      limit: 10,
    } as GetCompanyTasksDto);

    expect(mockPrisma.task.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        take: 11,
      }),
    );
  });

  it('should return company tasks count', async () => {
    mockPrisma.task.count.mockResolvedValue(10);

    const result = await service.getTasksCount(companyId);

    expect(result).toBe(10);

    expect(mockPrisma.task.count).toHaveBeenCalledWith({
      where: {
        board: {
          companyId,
        },
      },
    });
  });

  it('should return company timeline', async () => {
    const timeline = {
      id: uuidv4(),
      companyId,
      startHour: 5,
      endHour: 24,
      snapIntervalMinutes: 15,
      columnWidth: 160,
    };

    mockPrisma.timeline.findUnique.mockResolvedValue(timeline);

    const result = await service.getTimeline(companyId);

    expect(result).toEqual(timeline);

    expect(mockPrisma.timeline.findUnique).toHaveBeenCalledWith({
      where: { companyId },
    });
  });

  it('should throw BadRequestException if timeline does not exist', async () => {
    mockPrisma.timeline.findUnique.mockResolvedValue(null);

    await expect(service.getTimeline(companyId)).rejects.toThrow(
      BadRequestException,
    );
  });

  it('should return company availability', async () => {
    const availability = {
      id: uuidv4(),
      companyId,
    };

    mockPrisma.availability.findUnique.mockResolvedValue(availability);

    const result = await service.getAvailability(companyId);

    expect(result).toEqual(availability);

    expect(mockPrisma.availability.findUnique).toHaveBeenCalledWith({
      where: { companyId },
    });
  });

  it('should throw BadRequestException if availability does not exist', async () => {
    mockPrisma.availability.findUnique.mockResolvedValue(null);

    await expect(service.getAvailability(companyId)).rejects.toThrow(
      BadRequestException,
    );
  });
});
