import { z } from "zod";

export const competitionCreateSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().optional(),
  rules: z.string().optional(),
  prizes: z.string().optional(),
  startDate: z.string(),
  deadline: z.string(),
  isTrending: z.boolean().optional(),
  categoryId: z.string().min(1)
});
