import prisma from "../lib/prisma.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { requireCompanyRole } from "../helpers/requireCompanyRole.js";
import { TaskPriority, TaskStatus } from "../generated/prisma/client.js";
import { ForbiddenError } from "../errors/ForbiddenError.js";

type CreateTaskParams = {
  userId: string;
  boardId: string;
  title: string;
  priority?: TaskPriority;
  description?: string;
  assigneeId?: string;
  dueDate?: string;
};

type UpdateTaskParams = {
  userId: string;
  taskId: string;
  boardId: string;
  position?: number;
  status?: TaskStatus;
};

type GetTaskOverviewParams = { userId: string; companyId: string };
type GetTaskDashboardParams = { userId: string; companyId: string };
type GetTaskAnalyticsParams = {
  userId: string;
  companyId: string;
  days: number;
};

const getTaskOverview = async ({
  userId,
  companyId,
}: GetTaskOverviewParams) => {
  await requireCompanyRole(userId, companyId, ["member", "admin", "owner"]);
  const now = new Date();
  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const companyTask = { board: { companyId } };
  const [myTasks, inProgress, overdue, completed] = await Promise.all([
    prisma.task.count({ where: { ...companyTask, assigneeId: userId } }),
    prisma.task.count({ where: { ...companyTask, status: "inProgress" } }),
    prisma.task.count({
      where: { ...companyTask, dueDate: { lt: now }, status: { not: "done" } },
    }),
    prisma.task.count({
      where: {
        ...companyTask,
        status: "done",
        createdAt: { gte: sevenDaysAgo },
      },
    }),
  ]);
  return { myTasks, inProgress, overdue, completed };
};

const getTaskDashboard = async ({ userId, companyId }: GetTaskDashboardParams) => {
  await requireCompanyRole(userId, companyId, ["member", "admin", "owner"]);

  const tasks = await prisma.task.findMany({
    where: { board: { companyId } },
    select: {
      id: true,
      title: true,
      status: true,
      createdAt: true,
      createdBy: { select: { id: true, name: true, email: true, image: true } },
      activities: {
        where: { type: "statusChanged", toStatus: "done" },
        select: { createdAt: true },
        orderBy: { createdAt: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const now = new Date();
  const monthlyCompleted = Array.from({ length: 12 }, (_, month) => ({
    month,
    total: 0,
  }));

  for (const task of tasks) {
    const completionDate = task.activities[0]?.createdAt ??
      (task.status === "done" ? task.createdAt : null);
    if (completionDate && completionDate.getFullYear() === now.getFullYear()) {
      monthlyCompleted[completionDate.getMonth()].total += 1;
    }
  }

  const [createdEvents, statusEvents] = await Promise.all([
    prisma.taskActivity.findMany({
      where: { task: { board: { companyId } }, type: "created" },
      select: {
        id: true, createdAt: true, type: true,
        task: { select: { id: true, title: true } },
        actor: { select: { id: true, name: true, email: true, image: true } },
      },
      orderBy: { createdAt: "desc" }, take: 10,
    }),
    prisma.taskActivity.findMany({
      where: { task: { board: { companyId } }, type: "statusChanged", toStatus: { in: ["inProgress", "done"] } },
      select: {
        id: true, createdAt: true, type: true, toStatus: true,
        task: { select: { id: true, title: true } },
        actor: { select: { id: true, name: true, email: true, image: true } },
      },
      orderBy: { createdAt: "desc" }, take: 10,
    }),
  ]);

  const recentActivity = [...createdEvents, ...statusEvents]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 5)
    .map((event) => ({
      id: event.id,
      type: event.type,
      status: "toStatus" in event ? event.toStatus : null,
      createdAt: event.createdAt,
      task: event.task,
      user: event.actor,
    }));

  return { year: now.getFullYear(), monthlyCompleted, recentActivity };
};

const getTaskAnalytics = async ({
  userId,
  companyId,
  days,
}: GetTaskAnalyticsParams) => {
  await requireCompanyRole(userId, companyId, ["member", "admin", "owner"]);

  const end = new Date();
  end.setUTCHours(24, 0, 0, 0);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - days);

  const daily = new Map<string, { created: number; completed: number }>();
  for (let date = new Date(start); date < end; date.setUTCDate(date.getUTCDate() + 1)) {
    daily.set(date.toISOString().slice(0, 10), { created: 0, completed: 0 });
  }

  const [tasks, completionActivities, members, activeBoards, teamMembers] = await Promise.all([
    prisma.task.findMany({
      where: { board: { companyId } },
      select: {
        createdAt: true,
        status: true,
        priority: true,
        assigneeId: true,
      },
    }),
    prisma.taskActivity.findMany({
      where: {
        task: { board: { companyId } },
        createdAt: { gte: start, lt: end },
        type: "statusChanged",
        toStatus: "done",
      },
      select: {
        taskId: true,
        createdAt: true,
        task: { select: { dueDate: true } },
      },
    }),
    prisma.companyMember.findMany({
      where: { companyId },
      select: { user: { select: { id: true, name: true } } },
      orderBy: { user: { name: "asc" } },
    }),
    prisma.board.count({
      where: { companyId, tasks: { some: {} } },
    }),
    prisma.companyMember.count({ where: { companyId } }),
  ]);

  const status = { backlog: 0, inProgress: 0, done: 0 };
  const onTimeTaskIds = new Set<string>();
  const workload = new Map(
    members.map(({ user }) => [user.id, { name: user.name, tasks: 0 }]),
  );

  for (const task of tasks) {
    const item = daily.get(task.createdAt.toISOString().slice(0, 10));
    status[task.status] += 1;
    if (task.assigneeId) {
      const member = workload.get(task.assigneeId);
      if (member) member.tasks += 1;
    }
    if (item) item.created += 1;
  }

  for (const activity of completionActivities) {
    const item = daily.get(activity.createdAt.toISOString().slice(0, 10));
    if (item) item.completed += 1;

    if (activity.task.dueDate && activity.createdAt <= activity.task.dueDate) {
      onTimeTaskIds.add(activity.taskId);
    }
  }

  return {
    days: [...daily.entries()].map(([date, counts]) => ({ date, ...counts })),
    status: Object.entries(status).map(([name, total]) => ({ name, total })),
    workload: [...workload.entries()].map(([id, value]) => ({ id, ...value })),
    cards: {
      activeBoards,
      highPriority: tasks.filter((task) => task.priority === "high").length,
      teamMembers,
      onTimeCompletion: onTimeTaskIds.size,
    },
  };
};

const createTask = async ({
  userId,
  boardId,
  title,
  priority,
  description,
  assigneeId,
  dueDate,
}: CreateTaskParams) => {
  const board = await prisma.board.findUnique({
    where: { id: boardId },
    include: {
      company: true,
    },
  });

  if (!board) {
    throw new NotFoundError({
      message: "Board not found",
    });
  }

  await requireCompanyRole(userId, board.companyId, [
    "member",
    "admin",
    "owner",
  ]);

  return prisma.task.create({
    data: {
      title,
      description,
      priority,
      dueDate: dueDate ? new Date(dueDate) : null,
      boardId,
      assigneeId: assigneeId || null,
      createdById: userId,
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
  }).then(async (task) => {
    await prisma.taskActivity.create({
      data: { taskId: task.id, actorId: userId, type: "created" },
    });
    return task;
  });
};

const updateTask = async ({
  taskId,
  boardId,
  userId,
  position,
  status,
}: UpdateTaskParams) => {
  const task = await prisma.task.findFirst({
    where: {
      id: taskId,
      boardId,
      board: {
        company: {
          members: {
            some: { userId },
          },
        },
      },
    },
  });

  if (!task) {
    throw new ForbiddenError({
      message: "No access or task not found",
    });
  }

  const updated = await prisma.task.update({
    where: { id: taskId },
    data: {
      ...(status !== undefined && { status }),
      ...(position !== undefined && { position }),
    },
  });

  if (status !== undefined && status !== task.status) {
    await prisma.taskActivity.create({
      data: {
        taskId,
        actorId: userId,
        type: "statusChanged",
        fromStatus: task.status,
        toStatus: status,
      },
    });
  }

  return updated;
};

export const taskService = {
  createTask,
  updateTask,
  getTaskOverview,
  getTaskDashboard,
  getTaskAnalytics,
};
