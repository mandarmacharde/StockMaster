import { Router } from "express";
import { createWarehouseController, updateWarehouseController, deleteWarehouseController, listWarehousesController, getWarehouseController } from "./warehouse.controller.js";

const router = Router();

router.post("/", createWarehouseController);
router.get("/", listWarehousesController);
router.get("/:id", getWarehouseController);
router.put("/:id", updateWarehouseController);
router.delete("/:id", deleteWarehouseController);

export default router;
