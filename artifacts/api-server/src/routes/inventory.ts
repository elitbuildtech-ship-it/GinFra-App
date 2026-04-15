import { Router, type IRouter } from "express";
import { body, query } from "express-validator";
import { createInventoryController, listInventoryController } from "../controllers/inventoryController";
import { authenticate, authorize } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router: IRouter = Router();
const inventoryStatuses = ["available", "sold"];

router.get("/inventory", authenticate, query("status").optional().isIn(inventoryStatuses), validate, listInventoryController);
router.post(
  "/inventory",
  authenticate,
  authorize("admin", "manager"),
  [
    body("property_name").trim().isLength({ min: 2 }),
    body("location").trim().isLength({ min: 2 }),
    body("price").isFloat({ min: 0 }),
    body("status").optional().isIn(inventoryStatuses),
    body("added_by").optional().isInt({ min: 1 }),
  ],
  validate,
  createInventoryController,
);

export default router;
