import { z } from "zod";

export const categoryCreateSchema = z.object({
  name: z.string().min(2).max(60)
});
