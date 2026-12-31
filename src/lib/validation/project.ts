import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().trim().min(1, "Project name is required."),
  role: z.string().trim(),
  url: z.string().trim().url("Enter a valid URL.").or(z.literal("")),
  startDate: z.string(),
  endDate: z.string(),
  description: z
    .string()
    .max(3000, "Description must be 3,000 characters or fewer."),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;
