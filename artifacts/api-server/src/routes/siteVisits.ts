import { Router, type IRouter } from "express";
import { body } from "express-validator";
import { createSiteVisitController, listSiteVisitsController } from "../controllers/siteVisitController";
import { authenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router: IRouter = Router();
const visitStatuses = ["scheduled", "completed", "cancelled"];

router.get("/site-visits", authenticate, listSiteVisitsController);
router.post(
  "/site-visits",
  authenticate,
  [
    body("lead_id").isInt({ min: 1 }),
    body("user_id").isInt({ min: 1 }),
    body("visit_date").isISO8601(),
    body("location").trim().isLength({ min: 2 }),
    body("notes").optional().trim(),
    body("status").optional().isIn(visitStatuses),
  ],
  validate,
  createSiteVisitController,
);

export default router;
