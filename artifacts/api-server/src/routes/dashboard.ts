import { Router, type IRouter } from "express";
import { dashboardActivityController, dashboardStatsController } from "../controllers/dashboardController";
import { authenticate } from "../middlewares/auth";

const router: IRouter = Router();

router.get("/dashboard/stats", authenticate, dashboardStatsController);
router.get("/dashboard/activity", authenticate, dashboardActivityController);

export default router;