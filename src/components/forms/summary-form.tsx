"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useResumeStore } from "@/store/resume-store";
import { useResumeFormSync } from "@/hooks/use-resume-form-sync";
import {
  summarySchema,
  type SummaryFormValues,
} from "@/lib/validation/personal-info";

export function SummaryForm() {
  const summary = useResumeStore((state) => state.resume.data.summary);
  const updateSummary = useResumeStore((state) => state.updateSummary);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<SummaryFormValues>({
    resolver: zodResolver(summarySchema),
    defaultValues: { summary },
    mode: "onBlur",
  });

  useResumeFormSync(reset, getValues, { summary });

  const summaryField = register("summary");

  return (
    <form
      className="space-y-3"
      noValidate
      onSubmit={handleSubmit(() => undefined)}
    >
      <div className="space-y-2">
        <Label htmlFor="summary">Professional summary</Label>

        <Textarea
          id="summary"
          placeholder="Write a short introduction highlighting your experience, strengths, and career goals..."
          rows={7}
          aria-invalid={Boolean(errors.summary)}
          {...summaryField}
          onChange={(event) => {
            summaryField.onChange(event);
            updateSummary(event.target.value);
          }}
        />

        {errors.summary && (
          <p className="text-sm text-destructive" role="alert">
            {errors.summary.message}
          </p>
        )}

        <p className="text-xs text-muted-foreground">
          Keep it concise and focus on the value you bring to an employer.
        </p>
      </div>
    </form>
  );
}
