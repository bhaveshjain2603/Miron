import { Router, type IRouter } from "express";
import healthRouter from "./health.routes";
import mironRouter from "./miron.routes";

const router: IRouter = Router();

router.use(healthRouter);
router.use(mironRouter);

export default router;
