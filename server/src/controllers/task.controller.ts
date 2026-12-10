import { Request, Response } from "express";
import { io } from "../server.js";
import {
  CreateTaskDto,
  UpdateTaskDto,
  UpdateTaskParamsDto,
  TaskOverviewParamsDto,
  TaskAnalyticsQueryDto,
} from "../validate/task.validation.js";
import { taskService } from "../services/task.service.js";

type CreateTaskRequest = Request<{}, {}, CreateTaskDto>;
type UpdateTaskRequest = Request<UpdateTaskParamsDto, {}, UpdateTaskDto>;
type TaskOverviewRequest = Request<TaskOverviewParamsDto>;
type TaskDashboardRequest = Request<TaskOverviewParamsDto>;
type TaskAnalyticsRequest = Request<
  TaskOverviewParamsDto,
  {},
  {},
  Partial<TaskAnalyticsQueryDto>
>;

const getTaskOverview = async (req: TaskOverviewRequest, res: Response) => {
  const overview = await taskService.getTaskOverview({
    userId: req.user.id,
    companyId: req.params.companyId,
  });
  return res.status(200).json(overview);
};

const getTaskDashboard = async (req: TaskDashboardRequest, res: Response) => {
  const dashboard = await taskService.getTaskDashboard({
    userId: req.user.id,
    companyId: req.params.companyId,
  });
  return res.status(200).json(dashboard);
};

const getTaskAnalytics = async (
  req: TaskAnalyticsRequest,
  res: Response,
) => {
  const analytics = await taskService.getTaskAnalytics({
    userId: req.user.id,
    companyId: req.params.companyId,
    days: req.query.days ?? 7,
  });
  return res.status(200).json(analytics);
};

const newTask = async (req: CreateTaskRequest, res: Response) => {
  const task = await taskService.createTask({
    userId: req.user.id,
    ...req.body,
  });

  io.to(req.body.boardId).emit("board-updated");

  return res.status(201).json(task);
};

const updateTask = async (req: UpdateTaskRequest, res: Response) => {
  const { taskId } = req.params;

  const updated = await taskService.updateTask({
    userId: req.user.id,
    taskId: taskId,
    ...req.body,
  });

  io.to(req.body.boardId).emit("board-updated");

  return res.status(200).json(updated);
};

export {
  newTask,
  updateTask,
  getTaskOverview,
  getTaskDashboard,
  getTaskAnalytics,
};
