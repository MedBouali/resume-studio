import { z } from "zod";

export const languageSchema = z.object({
  name: z.string().trim().min(1, "Language name is required."),
  proficiency: z.enum([
    "native",
    "fluent",
    "advanced",
    "intermediate",
    "basic",
  ]),
});

export type LanguageFormValues = z.infer<typeof languageSchema>;
