import { Router, type IRouter } from "express";
import healthRouter from "./health";
import accountsRouter from "./accounts";
import statsRouter from "./stats";
import sponsorsRouter from "./sponsors";

const router: IRouter = Router();

router.use(healthRouter);
router.use(accountsRouter);
router.use(statsRouter);
router.use(sponsorsRouter);

export default router;
