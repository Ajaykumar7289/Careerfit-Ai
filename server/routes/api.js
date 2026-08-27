import { Router } from "express";
import {
  handleHealthCheck,
  handleAnalyze,
  handleOptimize,
  handleGenerateReport,
} from "../controllers/analysisController.js";

const router = Router();

router.get("/health", handleHealthCheck);
router.post("/analyze", handleAnalyze);
router.post("/resume/optimize", handleOptimize);
router.post("/report/generate", handleGenerateReport);

export default router;
