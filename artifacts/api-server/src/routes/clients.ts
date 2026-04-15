import { Router, type IRouter } from "express";
import { body, query } from "express-validator";
import { createClientController, listClientsController } from "../controllers/clientController";
import { authenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router: IRouter = Router();

router.get(
  "/clients",
  authenticate,
  [query("page").optional().isInt({ min: 1 }), query("limit").optional().isInt({ min: 1, max: 100 }), query("search").optional().trim()],
  validate,
  listClientsController,
);
router.post(
  "/clients",
  authenticate,
  [
    body("name").trim().isLength({ min: 2 }),
    body("phone").trim().isLength({ min: 7 }),
    body("email").optional().isEmail().normalizeEmail(),
    body("linked_lead_id").optional().isInt({ min: 1 }),
  ],
  validate,
  createClientController,
);

export default router;
