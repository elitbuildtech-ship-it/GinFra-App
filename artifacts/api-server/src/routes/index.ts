import { Router, type IRouter } from "express";
import attendanceRouter from "./attendance";
import authRouter from "./auth";
import clientsRouter from "./clients";
import dashboardRouter from "./dashboard";
import expensesRouter from "./expenses";
import healthRouter from "./health";
import inventoryRouter from "./inventory";
import leadsRouter from "./leads";
import siteVisitsRouter from "./siteVisits";
import usersRouter from "./users";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(usersRouter);
router.use(leadsRouter);
router.use(siteVisitsRouter);
router.use(expensesRouter);
router.use(attendanceRouter);
router.use(inventoryRouter);
router.use(clientsRouter);
router.use(dashboardRouter);

export default router;
