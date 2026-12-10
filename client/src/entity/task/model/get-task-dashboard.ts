import { http } from "@/shared/api/http";
import { SERVER_ENDPOINTS } from "@/shared/config/server-endpoints";
import { TaskDashboard } from "@/shared/types/bd-types";

export const getTaskDashboard = async (companyId: string): Promise<TaskDashboard> => {
  const response = await http.get(SERVER_ENDPOINTS.task.dashboard(companyId));
  return response.data;
};
