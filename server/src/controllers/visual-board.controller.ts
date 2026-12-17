import { Request, Response } from "express";
import {
  GetVisualBoardDto,
  UpdateVisualBoardBodyDto,
  UpdateVisualBoardDto,
} from "../validate/visual-board.validation.js";
import { visualBoardService } from "../services/index.js";
import { Prisma } from "../generated/prisma/client.js";
import { io } from "../server.js";

type GetVisualBoardRequest = Request<GetVisualBoardDto, {}, {}>;
type UpdateVisualBoardRequest = Request<
  UpdateVisualBoardDto,
  {},
  UpdateVisualBoardBodyDto
>;

const getBoard = async (req: GetVisualBoardRequest, res: Response) => {
  const board = await visualBoardService.getVisualBoard({
    userId: req.user.id,
    ...req.params,
  });

  return res.status(200).json(board);
};

const updateBoard = async (req: UpdateVisualBoardRequest, res: Response) => {
  const board = await visualBoardService.updateVisualBoard({
    userId: req.user.id,
    companyId: req.params.companyId,
    data: req.body.data as Prisma.InputJsonValue,
  });

  io.to(req.params.companyId).emit("visual-board-updated");

  return res.status(200).json(board);
};

export { getBoard, updateBoard };
