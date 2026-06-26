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
    const quotes = await service.getAllQuotes();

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
    const id = req.params.id as string;

    const { status } = updateStatusSchema.parse(req.body);

    const quote = await service.updateStatus(id, status);

    return res.json(quote);
}
}