import express from "express";
import bookRoutes from "./src/modules/books/book.routes.js";
import { bootstrapDB } from "./src/config/database.js";
import authorRoutes from "./src/modules/authors/author.routes.js";
import logRouter from "./src/modules/logs/log.routes.js";
const port = process.env.PORT;

const app = express();
app.use(express.json());
bootstrapDB(app, port);

app.use("/collection/books", bookRoutes);
app.use("/collection/authors", authorRoutes);
app.use("/collection/logs", logRouter);

export default app;
