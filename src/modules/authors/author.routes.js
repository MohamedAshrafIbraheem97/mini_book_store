import { Router } from "express";
import * as authorController from "./author.controller.js";

const authorRoutes = Router();

authorRoutes.post("/", authorController.create);

export default authorRoutes;
