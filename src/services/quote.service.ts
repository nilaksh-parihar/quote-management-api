import { QuoteStatus } from "@prisma/client";
import { QuoteRepository } from "../repositories/quote.repository";

export class QuoteService {
  private repository = new QuoteRepository();

  async createQuote(data: {
    customer: string;
    project: string;
    estimatedValue: number;
  }) {
    return this.repository.create(data);
  }

  async getAllQuotes() {
    return this.repository.findAll();
  }

  async getQuoteById(id: string) {
    return this.repository.findById(id);
  }

  async updateStatus(id: string, status: QuoteStatus) {
    return this.repository.updateStatus(id, status);
  }
}