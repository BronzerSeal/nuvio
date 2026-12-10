import { http } from "@/shared/api/http";
import { SERVER_ENDPOINTS } from "@/shared/config/server-endpoints";
import { TaskOverview } from "@/shared/types/bd-types";

export const getTaskOverview = async (companyId: string): Promise<TaskOverview> => {
  const response = await http.get(SERVER_ENDPOINTS.task.overview(companyId));
  return response.data;
};
