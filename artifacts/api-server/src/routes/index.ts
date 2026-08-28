import { Router, type IRouter } from "express";
import healthRouter from "./health.routes";
import morvoRouter from "./morvo.routes";

const router: IRouter = Router();

router.use(healthRouter);
router.use(morvoRouter);

export default router;
