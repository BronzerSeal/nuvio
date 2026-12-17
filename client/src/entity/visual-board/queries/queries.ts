import { useMutation, useQuery } from "@tanstack/react-query";
import { getVisualBoard } from "../model/get-visual-board";
import { updateVisualBoard } from "../model/update-visual-board";
import type { ExcalidrawInitialDataState } from "@excalidraw/excalidraw/types";

export const useVisualBoard = (companyId: string, enabled: boolean) => {
  return useQuery({
    queryKey: ["visual-board", companyId],
    queryFn: () => getVisualBoard(companyId),
    enabled,
  });
};

export const useUpdateVisualBoard = () => {
  return useMutation({
    mutationKey: ["update-visual-board"],
    mutationFn: ({
      companyId,
      data,
    }: {
      companyId: string;
      data: ExcalidrawInitialDataState;
    }) => updateVisualBoard(companyId, data),
  });
};
