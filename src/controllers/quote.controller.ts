import { Request, Response } from "express";
import { createQuoteSchema } from "../validators/quote.validator";
import { QuoteService } from "../services/quote.service";
import { updateStatusSchema } from "../validators/status.validator";

const service = new QuoteService();

export class QuoteController {
  async create(req: Request, res: Response) {
    try {
      const data = createQuoteSchema.parse(req.body);

      const quote = await service.createQuote(data);

      return res.status(201).json(quote);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message,
      });
    }
  }

  async getAll(req: Request, res: Response) {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const quotes = await service.getAllQuotes(page, limit);

    return res.json(quotes);
  }

  async getById(req: Request, res: Response) {
    const id = req.params.id as string;

    const quote = await service.getQuoteById(id);

    if (!quote) {
      return res.status(404).json({
        message: "Quote not found",
      });
    }

    return res.json(quote);
  }
async updateStatus(req: Request, res: Response) {
  try {
    const id = req.params.id as string;

    const { status } = updateStatusSchema.parse(req.body);

    const quote = await service.updateStatus(id, status);

    return res.json(quote);
  } catch (error: any) {
    return res.status(400).json({
      message: error.message,
    });
  }
}
async analyze(req: Request, res: Response) {
  try {

    const id = req.params.id as string;

    const result = await service.analyzeQuote(id);

    return res.json(result);

  } catch (error: any) {

    return res.status(400).json({
      message: error.message,
    });

  }
}
}