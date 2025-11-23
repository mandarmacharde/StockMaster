import { Router } from "express";
import { stockByProductController, stockByLocationController, stockByWarehouseController, lowStockController } from "./stock.controller.js";

const router = Router();

router.get("/product/:productId", stockByProductController);
router.get("/location/:locationId", stockByLocationController);
router.get("/warehouse/:warehouseId", stockByWarehouseController);
router.get("/low", lowStockController);

export default router;
