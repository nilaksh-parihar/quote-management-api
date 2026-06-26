import { z } from "zod";

export const createQuoteSchema = z.object({
  customer: z.string().trim().min(1, "Customer is required"),

  project: z.string().trim().min(1, "Project is required"),

  estimatedValue: z.number().positive("Estimated value must be greater than 0"),
});