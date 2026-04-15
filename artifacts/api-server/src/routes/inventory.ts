import { Router, type IRouter } from "express";
import { body, query } from "express-validator";
import { createInventoryController, listInventoryController } from "../controllers/inventoryController";
import { authenticate, authorize } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router: IRouter = Router();
const inventoryStatuses = ["in_stock", "low_stock", "out_of_stock"];

router.get("/inventory", authenticate, query("status").optional().isIn(inventoryStatuses), validate, listInventoryController);
router.post(
  "/inventory",
  authenticate,
  authorize("admin", "manager"),
  [
    body("name").trim().isLength({ min: 2 }),
    body("category").optional().trim(),
    body("quantity").isFloat({ min: 0 }),
    body("unit").optional().trim(),
    body("location").trim().isLength({ min: 2 }),
    body("status").optional().isIn(inventoryStatuses),
    body("added_by").optional().isInt({ min: 1 }),
  ],
  validate,
  createInventoryController,
);

export default router;
