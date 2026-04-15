import { Router, type IRouter } from "express";
import { param } from "express-validator";
import { getUserController, listUsersController } from "../controllers/userController";
import { authenticate, authorize } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router: IRouter = Router();

router.get("/users", authenticate, authorize("admin", "manager"), listUsersController);
router.get("/users/:id", authenticate, param("id").isInt({ min: 1 }), validate, getUserController);

export default router;
