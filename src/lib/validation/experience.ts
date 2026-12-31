import { z } from "zod";

export const experienceSchema = z
  .object({
    company: z.string().trim().min(1, "Company name is required."),
    position: z.string().trim().min(1, "Job title is required."),
    location: z.string().trim(),
    startDate: z.string().min(1, "Start date is required."),
    endDate: z.string(),
    isCurrent: z.boolean(),
    description: z.string().max(3000, "Description is too long."),
  })
  .refine((data) => data.isCurrent || data.endDate.length > 0, {
    message: "End date is required unless this is your current position.",
    path: ["endDate"],
  });

export type ExperienceFormValues = z.infer<typeof experienceSchema>;
