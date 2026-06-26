import express from "express";
import quoteRoutes from "./routes/quote.routes";
import { errorHandler } from "./middleware/error.middleware";
import { logger } from "./middleware/logger.middleware";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Backend Assignment API is running 🚀",
  });
});

app.use("/quotes", quoteRoutes);

export default app;

app.use(errorHandler);
app.use(logger);