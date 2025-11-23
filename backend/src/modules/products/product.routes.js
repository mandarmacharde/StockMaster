import { Router } from "express";
import { createProductController, updateProductController, deleteProductController, listProductsController } from "./product.controller.js";
import requireRoles from "../../middlewares/roles.js";

const router = Router();

router.post("/", requireRoles(["Admin", "Manager"]), createProductController);
router.put("/:id", updateProductController);
router.delete("/:id", requireRoles(["Admin", "Manager"]), deleteProductController);
router.get("/", listProductsController);

export default router;
