import { Router } from "express";
import { gethealth } from "../controllers/health.controller.js";

const router = Router();

router.get("/", gethealth);

export default router;

