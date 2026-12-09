import { Router } from "express";
import * as bookController from "./book.controller.js";

const bookRoutes = Router();

bookRoutes.post("/", bookController.create);
bookRoutes.post("/batch", bookController.createMany);
bookRoutes.patch("/:bookName", bookController.updateOne);
bookRoutes.get("/title", bookController.findBook);
bookRoutes.get("/year", bookController.findBookBetweenYears);
bookRoutes.get("/genre", bookController.findByGenre);
bookRoutes.get("/skip-limit", bookController.skipLimit);
bookRoutes.get("/year-integer", bookController.yearInteger);
bookRoutes.get("/exclude-genres", bookController.excludeGenres);
bookRoutes.delete("/before-year", bookController.deleteBooks);
bookRoutes.get("/aggregate1", bookController.aggregate1);
bookRoutes.get("/aggregate2", bookController.aggregate2);
bookRoutes.get("/aggregate3", bookController.aggregate3);
bookRoutes.get("/aggregate4", bookController.aggregate4);

export default bookRoutes;
