import { Router, type IRouter } from "express";
import healthRouter from "./health";
import morvoRouter from "./morvo";

const router: IRouter = Router();

router.use(healthRouter);
router.use(morvoRouter);

export default router;
