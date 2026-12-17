import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { visualBoardValidation } from "../validate/index.js";
import { visualBoardController } from "../controllers/index.js";

const router = Router();

// GET /visual-board/company/:companyId
router.get(
  "/company/:companyId",
  authMiddleware,
  validate({
    params: visualBoardValidation.getVisualBoard,
  }),
  visualBoardController.getBoard,
);

// PATCH /visual-board/company/:companyId
router.patch(
  "/company/:companyId",
  authMiddleware,
  validate({
    params: visualBoardValidation.updateVisualBoard,
    body: visualBoardValidation.updateVisualBoardBody,
  }),
  visualBoardController.updateBoard,
);

export default router;
