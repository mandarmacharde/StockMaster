import { Router } from "express";
import { exportProductsController, exportStockController, exportLedgerController } from "./export.controller.js";

const router = Router();

router.get("/products", exportProductsController);
router.get("/stock", exportStockController);
router.get("/ledger", exportLedgerController);

export default router;
