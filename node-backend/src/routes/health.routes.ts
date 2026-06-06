import { Router } from "express";
import { aiHealth } from "../controllers/health.controller";

const router = Router();

router.get("/ai", aiHealth);

export default router; 