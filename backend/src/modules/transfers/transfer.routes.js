import { Router } from "express";
import { createTransferController, validateTransferController, getTransferController, listTransfersController } from "./transfer.controller.js";
import requireRoles from "../../middlewares/roles.js";

const router = Router();

router.post("/create", requireRoles(["Admin", "Manager"]), createTransferController);
router.get("/", listTransfersController);
router.get("/:id", getTransferController);
router.post("/validate/:id", requireRoles(["Admin", "Manager"]), validateTransferController);

export default router;
