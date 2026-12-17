import { requireCompanyRole } from "../helpers/requireCompanyRole.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import prisma from "../lib/prisma.js";
import { Prisma } from "../generated/prisma/client.js";

type GetVisualBoardParams = {
  userId: string;
  companyId: string;
};

type UpdateVisualBoardParams = GetVisualBoardParams & {
  data: Prisma.InputJsonValue;
};

export const getVisualBoard = async ({
  userId,
  companyId,
}: GetVisualBoardParams) => {
  await requireCompanyRole(userId, companyId, ["member", "admin", "owner"]);

  const visualBoard = await prisma.visualBoard.findUnique({
    where: { companyId },
  });

  if (!visualBoard) {
    throw new NotFoundError({
      message: "Visual board not found",
    });
  }

  return visualBoard;
};

export const updateVisualBoard = async ({
  userId,
  companyId,
  data,
}: UpdateVisualBoardParams) => {
  await requireCompanyRole(userId, companyId, ["member", "admin", "owner"]);

  const visualBoard = await prisma.visualBoard.findUnique({
    where: { companyId },
    select: { id: true },
  });

  if (!visualBoard) {
    throw new NotFoundError({
      message: "Visual board not found",
    });
  }

  return prisma.visualBoard.update({
    where: { companyId },
    data: { data },
  });
};
