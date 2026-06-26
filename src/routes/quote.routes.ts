import { Router } from "express";
import { QuoteController } from "../controllers/quote.controller";

const router = Router();

const controller = new QuoteController();

router.post("/", controller.create.bind(controller));

router.get("/", controller.getAll.bind(controller));

router.get("/:id", controller.getById.bind(controller));

router.patch("/:id/status", controller.updateStatus.bind(controller));

router.post("/:id/analyze", controller.analyze.bind(controller));

export default router;