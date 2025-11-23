import { Router } from "express";
import { createDeliveryController, validateDeliveryController, getDeliveryController, listDeliveriesController } from "./delivery.controller.js";
import requireRoles from "../../middlewares/roles.js";

const router = Router();

router.post("/create", requireRoles(["Admin", "Manager"]), createDeliveryController);
router.get("/", listDeliveriesController);
router.get("/:id", getDeliveryController);
router.post("/validate/:id", requireRoles(["Admin", "Manager"]), validateDeliveryController);

export default router;
