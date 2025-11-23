import { Router } from "express";
import { createReceiptController, getReceiptController, listReceiptsController, validateReceiptController } from "./receipt.controller.js";
import requireRoles from "../../middlewares/roles.js";

const router = Router();

router.post("/create", requireRoles(["Admin", "Manager"]), createReceiptController);
router.get("/:id", getReceiptController);
router.get("/", listReceiptsController);
router.post("/validate/:id", requireRoles(["Admin", "Manager"]), validateReceiptController);

export default router;
