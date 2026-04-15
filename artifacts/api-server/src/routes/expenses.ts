import { Router, type IRouter } from "express";
import { body, param, query } from "express-validator";
import { createExpenseController, listExpensesController, updateExpenseController } from "../controllers/expenseController";
import { authenticate, authorize } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router: IRouter = Router();
const expenseStatuses = ["pending", "approved", "rejected"];

router.get("/expenses", authenticate, query("status").optional().isIn(expenseStatuses), validate, listExpensesController);
router.post(
  "/expenses",
  authenticate,
  [
    body("user_id").isInt({ min: 1 }),
    body("title").optional().trim().isLength({ min: 2 }),
    body("amount").isFloat({ min: 0 }),
    body("category").trim().isLength({ min: 2 }),
    body("description").optional().trim(),
  ],
  validate,
  createExpenseController,
);
router.put(
  "/expenses/:id",
  authenticate,
  authorize("admin", "manager"),
  [param("id").isInt({ min: 1 }), body("status").isIn(expenseStatuses)],
  validate,
  updateExpenseController,
);

export default router;
