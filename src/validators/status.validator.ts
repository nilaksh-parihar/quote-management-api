import { z } from "zod";

export const updateStatusSchema = z.object({
  status: z.enum([
    "New",
    "In_Review",
    "Needs_Info",
    "Completed",
  ]),
});