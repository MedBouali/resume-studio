import { z } from "zod";

export const additionalInfoSchema = z.object({
  title: z.string().trim().min(1, "Section title is required."),
  content: z
    .string()
    .trim()
    .min(1, "Section content is required.")
    .max(3000, "Content must be 3,000 characters or fewer."),
});

export type AdditionalInfoFormValues = z.infer<typeof additionalInfoSchema>;
