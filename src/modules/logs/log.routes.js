import { Router } from "express";
import * as logController from "./log.controller.js";

const logRouter = Router();
logRouter.post("/capped", logController.create);

export default logRouter;
