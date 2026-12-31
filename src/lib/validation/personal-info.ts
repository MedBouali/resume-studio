import { z } from "zod";

export const personalInfoSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required."),
  jobTitle: z.string().trim(),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .or(z.literal("")),
  phone: z.string().trim(),
  location: z.string().trim(),
  website: z.string().trim().url("Enter a valid URL.").or(z.literal("")),
  linkedIn: z.string().trim().url("Enter a valid URL.").or(z.literal("")),
  github: z.string().trim().url("Enter a valid URL.").or(z.literal("")),
});

export type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;

export const summarySchema = z.object({
  summary: z.string().max(2000, "Summary must be 2,000 characters or fewer."),
});

export type SummaryFormValues = z.infer<typeof summarySchema>;
