import prisma from "../prisma/client";
import { QuoteStatus } from "@prisma/client";

export class QuoteRepository {
  async create(data: {
    customer: string;
    project: string;
    estimatedValue: number;
  })       
{
    return prisma.quoteRequest.create({
      data,
    });
  }
async findAll(page: number, limit: number) {

  return prisma.quoteRequest.findMany({

    skip: (page - 1) * limit,

    take: limit,

    orderBy: {
      createdDate: "desc",
    },

  });

}
async findById(id: string) {
  return prisma.quoteRequest.findUnique({
    where: {
      id,
    },
    include: {
      analyses: true,
    },
  });
}
async updateStatus(id: string, status: QuoteStatus) {
  return prisma.quoteRequest.update({
    where: {
      id,
    },
    data: {
      status,
    },
  });
}
async createAnalysis(data: {
  quoteId: string;
  risk: string;
  confidence: number;
  missingItems: string[];
}) {
  return prisma.analysisResult.create({
    data: {
      quoteId: data.quoteId,
      risk: data.risk,
      confidence: data.confidence,
      missingItems: data.missingItems,
    },
  });
}
async findWithAnalysis(id: string) {
  return prisma.quoteRequest.findUnique({
    where: {
      id,
    },
    include: {
      analyses: true,
    },
  });
}
}

