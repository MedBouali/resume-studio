import { z } from "zod";

export const certificationSchema = z.object({
  name: z.string().trim().min(1, "Certification name is required."),
  issuer: z.string().trim(),
  issueDate: z.string(),
  expirationDate: z.string(),
  credentialUrl: z.string().trim().url("Enter a valid URL.").or(z.literal("")),
});

export type CertificationFormValues = z.infer<typeof certificationSchema>;
