import { Router } from "express";
import { listActivityController } from "./activity.controller.js";

const router = Router();

router.get("/", listActivityController);

export default router;
