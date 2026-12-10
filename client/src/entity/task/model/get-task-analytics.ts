import { http } from "@/shared/api/http";
import { SERVER_ENDPOINTS } from "@/shared/config/server-endpoints";
import { TaskAnalytics } from "@/shared/types/bd-types";

export const getTaskAnalytics = async (
  companyId: string,
  days = 7,
): Promise<TaskAnalytics> => {
  const response = await http.get(SERVER_ENDPOINTS.task.analytics(companyId), {
    params: { days },
  });
  return response.data;
};
