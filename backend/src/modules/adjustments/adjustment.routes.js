import { Router } from "express";
import { createAdjustmentController, getAdjustmentController, listAdjustmentsController } from "./adjustment.controller.js";
import requireRoles from "../../middlewares/roles.js";

const router = Router();

router.post("/create", requireRoles(["Admin", "Manager"]), createAdjustmentController);
router.get("/", listAdjustmentsController);
router.get("/:id", getAdjustmentController);

export default router;
