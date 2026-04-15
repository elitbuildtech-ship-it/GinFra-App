import { Router, type IRouter } from "express";
import { body } from "express-validator";
import { loginController, registerController } from "../controllers/authController";
import { validate } from "../middlewares/validate";

const router: IRouter = Router();

router.post(
  "/auth/register",
  [
    body("name").trim().isLength({ min: 2 }).withMessage("Name is required"),
    body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
    body("role").optional().isIn(["admin", "manager", "agent"]),
    body("phone").optional().trim().isLength({ min: 7 }),
  ],
  validate,
  registerController,
);

router.post(
  "/auth/login",
  [
    body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validate,
  loginController,
);

export default router;
