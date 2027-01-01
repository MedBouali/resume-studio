"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Copy, GraduationCap, Plus, Trash2 } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useResumeStore } from "@/store/resume-store";
import { useResumeFormSync } from "@/hooks/use-resume-form-sync";
import {
  educationSchema,
  type EducationFormValues,
} from "@/lib/validation/education";
import type { Education } from "@/types/resume";

interface EducationEntryProps {
  education: Education;
}

function EducationEntry({ education }: EducationEntryProps) {
  const duplicateEducation = useResumeStore(
    (state) => state.duplicateEducation,
  );
  const updateEducation = useResumeStore((state) => state.updateEducation);
  const removeEducation = useResumeStore((state) => state.removeEducation);

  const {
    register,
    handleSubmit,
    getValues,
    control,
    reset,
    formState: { errors },
  } = useForm<EducationFormValues>({
    resolver: zodResolver(educationSchema),
    defaultValues: education,
    mode: "onBlur",
  });

  useResumeFormSync(reset, getValues, education);

  const isCurrent = useWatch({
    control,
    name: "isCurrent",
  });

  return (
    <Card>
      <CardContent className="space-y-5 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-medium">
              {education.degree || "New education"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {education.institution || "Institution name"}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Duplicate education"
              title="Duplicate education"
              onClick={() => duplicateEducation(education.id)}
            >
              <Copy className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Remove education"
              onClick={() => removeEducation(education.id)}
            >
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </div>
        </div>

        <form
          className="space-y-4"
          noValidate
          onSubmit={handleSubmit(() => undefined)}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`degree-${education.id}`}>Degree</Label>
              <Input
                id={`degree-${education.id}`}
                placeholder="e.g. Bachelor of Science"
                aria-invalid={Boolean(errors.degree)}
                {...register("degree", {
                  onChange: (event) =>
                    updateEducation(education.id, {
                      degree: event.target.value,
                    }),
                })}
              />
              {errors.degree && (
                <p className="text-sm text-destructive" role="alert">
                  {errors.degree.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor={`institution-${education.id}`}>Institution</Label>
              <Input
                id={`institution-${education.id}`}
                placeholder="e.g. University of Illinois"
                aria-invalid={Boolean(errors.institution)}
                {...register("institution", {
                  onChange: (event) =>
                    updateEducation(education.id, {
                      institution: event.target.value,
                    }),
                })}
              />
              {errors.institution && (
                <p className="text-sm text-destructive" role="alert">
                  {errors.institution.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor={`fieldOfStudy-${education.id}`}>
                Field of study
              </Label>
              <Input
                id={`fieldOfStudy-${education.id}`}
                placeholder="e.g. Computer Science"
                {...register("fieldOfStudy", {
                  onChange: (event) =>
                    updateEducation(education.id, {
                      fieldOfStudy: event.target.value,
                    }),
                })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`location-${education.id}`}>Location</Label>
              <Input
                id={`location-${education.id}`}
                placeholder="e.g. Chicago, IL"
                {...register("location", {
                  onChange: (event) =>
                    updateEducation(education.id, {
                      location: event.target.value,
                    }),
                })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`startDate-${education.id}`}>Start date</Label>
              <Input
                id={`startDate-${education.id}`}
                type="month"
                aria-invalid={Boolean(errors.startDate)}
                {...register("startDate", {
                  onChange: (event) =>
                    updateEducation(education.id, {
                      startDate: event.target.value,
                    }),
                })}
              />
              {errors.startDate && (
                <p className="text-sm text-destructive" role="alert">
                  {errors.startDate.message}
                </p>
              )}
            </div>

            {!isCurrent && (
              <div className="space-y-2">
                <Label htmlFor={`endDate-${education.id}`}>End date</Label>
                <Input
                  id={`endDate-${education.id}`}
                  type="month"
                  aria-invalid={Boolean(errors.endDate)}
                  {...register("endDate", {
                    onChange: (event) =>
                      updateEducation(education.id, {
                        endDate: event.target.value,
                      }),
                  })}
                />
                {errors.endDate && (
                  <p className="text-sm text-destructive" role="alert">
                    {errors.endDate.message}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <input
              id={`current-${education.id}`}
              type="checkbox"
              className="size-4 rounded border-input accent-primary"
              {...register("isCurrent", {
                onChange: (event) => {
                  updateEducation(education.id, {
                    isCurrent: event.target.checked,
                    ...(event.target.checked ? { endDate: "" } : {}),
                  });
                },
              })}
            />
            <Label htmlFor={`current-${education.id}`} className="font-normal">
              I currently study here
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`description-${education.id}`}>
              Additional details
            </Label>
            <Textarea
              id={`description-${education.id}`}
              rows={3}
              placeholder="Add relevant coursework, honors, awards, or other details."
              aria-invalid={Boolean(errors.description)}
              {...register("description", {
                onChange: (event) =>
                  updateEducation(education.id, {
                    description: event.target.value,
                  }),
              })}
            />
            {errors.description && (
              <p className="text-sm text-destructive" role="alert">
                {errors.description.message}
              </p>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export function EducationForm() {
  const education = useResumeStore((state) => state.resume.data.education);
  const addEducation = useResumeStore((state) => state.addEducation);

  return (
    <div className="space-y-4">
      {education.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <GraduationCap className="mx-auto size-8 text-muted-foreground" />
          <h3 className="mt-3 text-sm font-medium">No education added yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Add your academic background, degrees, and qualifications.
          </p>
        </div>
      ) : (
        education.map((entry) => (
          <EducationEntry key={entry.id} education={entry} />
        ))
      )}

      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => addEducation()}
      >
        <Plus className="size-4" />
        Add education
      </Button>
    </div>
  );
}
