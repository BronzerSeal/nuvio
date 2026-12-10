import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { taskValidation } from "../validate/index.js";
import { taskController } from "../controllers/index.js";

const router = Router();

router.get(
  "/company/:companyId/overview",
  authMiddleware,
  validate({ params: taskValidation.taskOverviewParamsSchema }),
  taskController.getTaskOverview,
);

router.get(
  "/company/:companyId/dashboard",
  authMiddleware,
  validate({ params: taskValidation.taskOverviewParamsSchema }),
  taskController.getTaskDashboard,
);

router.get(
  "/company/:companyId/analytics",
  authMiddleware,
  validate({
    params: taskValidation.taskOverviewParamsSchema,
    query: taskValidation.taskAnalyticsQuerySchema,
  }),
  taskController.getTaskAnalytics,
);

// POST /task/new-task
router.post(
  "/new-task",
  authMiddleware,
  validate({
    body: taskValidation.createTaskSchema,
  }),
  taskController.newTask,
);

// PATCH /task/:taskId
router.patch(
  "/:taskId",
  authMiddleware,
  validate({
    params: taskValidation.updateTaskParamsSchema,
    body: taskValidation.updateTaskSchema,
  }),
  taskController.updateTask,
);

export default router;
