import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createTask } from "../model/create-task";
import { toast } from "sonner";
import { queryClient } from "@/shared/lib/query-client";
import { updateTaskInfo } from "../model/update-task";
import { getTaskOverview } from "../model/get-task-overview";
import { getTaskDashboard } from "../model/get-task-dashboard";
import { getTaskAnalytics } from "../model/get-task-analytics";

export const useTaskOverview = (companyId: string, enabled: boolean) =>
  useQuery({
    queryKey: ["task-overview", companyId],
    queryFn: () => getTaskOverview(companyId),
    enabled,
  });

export const useTaskDashboard = (companyId: string, enabled: boolean) =>
  useQuery({
    queryKey: ["task-dashboard", companyId],
    queryFn: () => getTaskDashboard(companyId),
    enabled,
  });

export const useTaskAnalytics = (companyId: string, enabled: boolean) =>
  useQuery({
    queryKey: ["task-analytics", companyId],
    queryFn: () => getTaskAnalytics(companyId),
    enabled,
  });

export const useCreateTask = () => {
  return useMutation({
    mutationKey: ["create-task"],
    mutationFn: ({
      boardId,
      title,
      priority,
      description,
      assigneeId,
      dueDate,
    }: {
      boardId: string;
      title: string;
      priority?: "low" | "medium" | "high";
      description?: string;
      assigneeId?: string;
      dueDate?: Date;
    }) =>
      createTask(boardId, title, priority, description, assigneeId, dueDate),

    onSuccess: () => {
      toast.success("task created ");
    },

    onSettled: (_, __, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["board-task", variables.boardId],
      });
      queryClient.invalidateQueries({ queryKey: ["task-overview"] });
      queryClient.invalidateQueries({ queryKey: ["task-dashboard"] });
    },
  });
};

export const useUpdateTask = (boardId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-task-info"],

    mutationFn: ({
      taskId,
      position,
      status,
    }: {
      taskId: string;
      position: number;
      status: "backlog" | "inProgress" | "done";
    }) => updateTaskInfo(boardId, taskId, position, status),

    onMutate: async (updatedTask) => {
      await queryClient.cancelQueries({
        queryKey: ["board-task", boardId],
      });

      const prev = queryClient.getQueryData(["board-task", boardId]);

      queryClient.setQueryData(["board-task", boardId], (old: any) => {
        if (!old) return old;

        return old.map((task: any) =>
          task.id === updatedTask.taskId
            ? { ...task, status: updatedTask.status }
            : task,
        );
      });

      return { prev };
    },

    onError: (_err, _vars, ctx) => {
      queryClient.setQueryData(["board-task", boardId], ctx?.prev);
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["board-task", boardId],
      });
      queryClient.invalidateQueries({ queryKey: ["task-overview"] });
      queryClient.invalidateQueries({ queryKey: ["task-dashboard"] });
    },
  });
};
