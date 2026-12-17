import type { ExcalidrawInitialDataState } from "@excalidraw/excalidraw/types";
import { http } from "@/shared/api/http";
import { SERVER_ENDPOINTS } from "@/shared/config/server-endpoints";

export type VisualBoard = {
  id: string;
  companyId: string;
  data: ExcalidrawInitialDataState;
  createdAt: string;
  updatedAt: string;
};

export const getVisualBoard = async (
  companyId: string,
): Promise<VisualBoard> => {
  const response = await http.get<VisualBoard>(
    SERVER_ENDPOINTS.visualBoard.getVisualBoard(companyId),
  );

  return response.data;
};
