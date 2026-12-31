import { z } from "zod";

export const educationSchema = z
  .object({
    institution: z.string().trim().min(1, "Institution is required."),
    degree: z.string().trim().min(1, "Degree is required."),
    fieldOfStudy: z.string().trim(),
    location: z.string().trim(),
    startDate: z.string().min(1, "Start date is required."),
    endDate: z.string(),
    isCurrent: z.boolean(),
    description: z.string().max(3000, "Description is too long."),
  })
  .refine((data) => data.isCurrent || data.endDate.length > 0, {
    message: "End date is required unless this is ongoing.",
    path: ["endDate"],
  });

export type EducationFormValues = z.infer<typeof educationSchema>;
