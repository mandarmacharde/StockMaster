import { Router } from "express";
import { createLocationController, updateLocationController, deleteLocationController, listLocationsController, getLocationController } from "./location.controller.js";

const router = Router();

router.post("/", createLocationController);
router.get("/", listLocationsController);
router.get("/:id", getLocationController);
router.put("/:id", updateLocationController);
router.delete("/:id", deleteLocationController);

export default router;
