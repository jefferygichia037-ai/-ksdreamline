import { Router, type IRouter } from "express";
import healthRouter from "./health";
import businessRouter from "./business";
import ordersRouter from "./orders";
import mpesaRouter from "./mpesa";

const router: IRouter = Router();

router.use(healthRouter);
router.use(businessRouter);
router.use(ordersRouter);
router.use(mpesaRouter);

export default router;
