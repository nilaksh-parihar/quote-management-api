import { QuoteStatus } from "@prisma/client";
import { QuoteRepository } from "../repositories/quote.repository";
import { FastApiService } from "./fastapi.service";

export class QuoteService {
  private repository = new QuoteRepository();
  private fastApi = new FastApiService();

  async createQuote(data: {
    customer: string;
    project: string;
    estimatedValue: number;
  }) {
    return this.repository.create(data);
  }

async getAllQuotes(page: number, limit: number) {
    return this.repository.findAll(page, limit);
}

  async getQuoteById(id: string) {
    return this.repository.findById(id);
  }

  async updateStatus(id: string, status: QuoteStatus) {
    const quote = await this.repository.findById(id);

    if (!quote) {
        throw new Error("Quote not found");
    }

    return this.repository.updateStatus(id, status);
    }
    async analyzeQuote(id: string) {

  const quote = await this.repository.findById(id);

  if (!quote) {
    throw new Error("Quote not found");
  }

  const analysis = await this.fastApi.analyzeQuote(id);

  await this.repository.createAnalysis({
    quoteId: id,
    risk: analysis.risk,
    confidence: analysis.confidence,
    missingItems: analysis.missing_items,
  });

  return this.repository.findWithAnalysis(id);
}
}