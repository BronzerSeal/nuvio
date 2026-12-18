import type { ExcalidrawInitialDataState } from "@excalidraw/excalidraw/types";
import { http } from "@/shared/api/http";
import { SERVER_ENDPOINTS } from "@/shared/config/server-endpoints";
import type { VisualBoard } from "./get-visual-board";

export const updateVisualBoard = async (
  companyId: string,
  data: ExcalidrawInitialDataState,
): Promise<VisualBoard> => {
  const response = await http.patch<VisualBoard>(
    SERVER_ENDPOINTS.visualBoard.updateVisualBoard(companyId),
    { data },
  );

  return response.data;
};
