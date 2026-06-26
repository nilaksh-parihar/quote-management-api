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
  async findAll() {
  return prisma.quoteRequest.findMany({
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
}

