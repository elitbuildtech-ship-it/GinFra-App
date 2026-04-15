import { Router, type IRouter } from "express";
import { body, query } from "express-validator";
import { checkInController, checkOutController, listAttendanceController } from "../controllers/attendanceController";
import { authenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router: IRouter = Router();

router.get(
  "/attendance",
  authenticate,
  [query("date").optional().isISO8601(), query("user_id").optional().isInt({ min: 1 })],
  validate,
  listAttendanceController,
);
router.post("/attendance/check-in", authenticate, body("user_id").optional().isInt({ min: 1 }), validate, checkInController);
router.post("/attendance/check-out", authenticate, body("user_id").optional().isInt({ min: 1 }), validate, checkOutController);

export default router;
