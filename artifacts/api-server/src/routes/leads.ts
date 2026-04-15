import { Router, type IRouter } from "express";
import { body, param, query } from "express-validator";
import { createLeadController, deleteLeadController, listLeadsController, updateLeadController } from "../controllers/leadController";
import { authenticate, authorize } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router: IRouter = Router();
const leadStatuses = ["new", "contacted", "visit", "negotiation", "closed"];

router.get(
  "/leads",
  authenticate,
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
    query("status").optional().isIn(leadStatuses),
    query("assigned_to").optional().isInt({ min: 1 }),
    query("search").optional().trim(),
  ],
  validate,
  listLeadsController,
);

router.post(
  "/leads",
  authenticate,
  [
    body("name").trim().isLength({ min: 2 }),
    body("phone").trim().isLength({ min: 7 }),
    body("budget").optional().trim(),
    body("source").optional().trim(),
    body("property").optional().trim(),
    body("status").optional().isIn(leadStatuses),
    body("assigned_to").optional().isInt({ min: 1 }),
  ],
  validate,
  createLeadController,
);

router.put(
  "/leads/:id",
  authenticate,
  [
    param("id").isInt({ min: 1 }),
    body("name").optional().trim().isLength({ min: 2 }),
    body("phone").optional().trim().isLength({ min: 7 }),
    body("budget").optional().trim(),
    body("source").optional().trim(),
    body("property").optional().trim(),
    body("status").optional().isIn(leadStatuses),
    body("assigned_to").optional().isInt({ min: 1 }),
  ],
  validate,
  updateLeadController,
);

router.delete("/leads/:id", authenticate, authorize("admin", "manager"), param("id").isInt({ min: 1 }), validate, deleteLeadController);

export default router;
