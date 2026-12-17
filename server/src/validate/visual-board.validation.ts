import { z } from "zod";

export const getVisualBoard = z.object({
  companyId: z.string(),
});

export const updateVisualBoard = z.object({
  companyId: z.string(),
});

export const updateVisualBoardBody = z.object({
  data: z.record(z.string(), z.unknown()),
});

export type GetVisualBoardDto = z.infer<typeof getVisualBoard>;
export type UpdateVisualBoardDto = z.infer<typeof updateVisualBoard>;
export type UpdateVisualBoardBodyDto = z.infer<typeof updateVisualBoardBody>;
