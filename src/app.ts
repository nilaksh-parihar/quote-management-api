import express from "express";
import quoteRoutes from "./routes/quote.routes";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Backend Assignment API is running 🚀",
  });
});

app.use("/quotes", quoteRoutes);

export default app;