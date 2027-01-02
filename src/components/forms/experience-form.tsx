"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { BriefcaseBusiness, Copy, Plus, Trash2 } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useResumeStore } from "@/store/resume-store";
import { useResumeFormSync } from "@/hooks/use-resume-form-sync";
import {
  experienceSchema,
  type ExperienceFormValues,
} from "@/lib/validation/experience";
import type { WorkExperience } from "@/types/resume";

interface ExperienceEntryProps {
  experience: WorkExperience;
}

function ExperienceEntry({ experience }: ExperienceEntryProps) {
  const duplicateExperience = useResumeStore(
    (state) => state.duplicateExperience,
  );
  const updateExperience = useResumeStore((state) => state.updateExperience);
  const removeExperience = useResumeStore((state) => state.removeExperience);

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    setFocus,
    control,
    reset,
    formState: { errors },
  } = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceSchema),
    defaultValues: experience,
    mode: "onBlur",
  });

  useResumeFormSync(reset, getValues, experience);

  const isCurrent = useWatch({
    control,
    name: "isCurrent",
  });

  function addBullet() {
    const description = getValues("description");
    const separator =
      description && !description.endsWith("\n") ? "\n" : "";
    const nextDescription = `${description}${separator}• `;

    setValue("description", nextDescription, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
    updateExperience(experience.id, { description: nextDescription });
    setFocus("description");
  }

  return (
    <Card>
      <CardContent className="space-y-5 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-medium">
              {experience.position || "New position"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {experience.company || "Company name"}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Duplicate work experience"
              title="Duplicate work experience"
              onClick={() => duplicateExperience(experience.id)}
            >
              <Copy className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Remove work experience"
              onClick={() => removeExperience(experience.id)}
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
              <Label htmlFor={`position-${experience.id}`}>Job title</Label>
              <Input
                id={`position-${experience.id}`}
                placeholder="e.g. Frontend Developer"
                aria-invalid={Boolean(errors.position)}
                {...register("position", {
                  onChange: (event) =>
                    updateExperience(experience.id, {
                      position: event.target.value,
                    }),
                })}
              />
              {errors.position && (
                <p className="text-sm text-destructive" role="alert">
                  {errors.position.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor={`company-${experience.id}`}>Company</Label>
              <Input
                id={`company-${experience.id}`}
                placeholder="e.g. Acme Inc."
                aria-invalid={Boolean(errors.company)}
                {...register("company", {
                  onChange: (event) =>
                    updateExperience(experience.id, {
                      company: event.target.value,
                    }),
                })}
              />
              {errors.company && (
                <p className="text-sm text-destructive" role="alert">
                  {errors.company.message}
                </p>
              )}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor={`location-${experience.id}`}>Location</Label>
              <Input
                id={`location-${experience.id}`}
                placeholder="e.g. Chicago, IL"
                {...register("location", {
                  onChange: (event) =>
                    updateExperience(experience.id, {
                      location: event.target.value,
                    }),
                })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`startDate-${experience.id}`}>Start date</Label>
              <Input
                id={`startDate-${experience.id}`}
                type="month"
                aria-invalid={Boolean(errors.startDate)}
                {...register("startDate", {
                  onChange: (event) =>
                    updateExperience(experience.id, {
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
                <Label htmlFor={`endDate-${experience.id}`}>End date</Label>
                <Input
                  id={`endDate-${experience.id}`}
                  type="month"
                  aria-invalid={Boolean(errors.endDate)}
                  {...register("endDate", {
                    onChange: (event) =>
                      updateExperience(experience.id, {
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
              id={`current-${experience.id}`}
              type="checkbox"
              className="size-4 rounded border-input accent-primary"
              {...register("isCurrent", {
                onChange: (event) => {
                  updateExperience(experience.id, {
                    isCurrent: event.target.checked,
                    ...(event.target.checked ? { endDate: "" } : {}),
                  });
                },
              })}
            />
            <Label htmlFor={`current-${experience.id}`} className="font-normal">
              I currently work here
            </Label>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor={`description-${experience.id}`}>Description</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={addBullet}
              >
                Add bullet
              </Button>
            </div>
            <Textarea
              id={`description-${experience.id}`}
              rows={4}
              placeholder="Describe your responsibilities and achievements. Use measurable results where possible."
              aria-invalid={Boolean(errors.description)}
              {...register("description", {
                onChange: (event) =>
                  updateExperience(experience.id, {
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

export function ExperienceForm() {
  const experiences = useResumeStore((state) => state.resume.data.experience);
  const addExperience = useResumeStore((state) => state.addExperience);

  return (
    <div className="space-y-4">
      {experiences.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <BriefcaseBusiness className="mx-auto size-8 text-muted-foreground" />
          <h3 className="mt-3 text-sm font-medium">No work experience yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Add your current or previous positions to showcase your experience.
          </p>
        </div>
      ) : (
        experiences.map((experience) => (
          <ExperienceEntry key={experience.id} experience={experience} />
        ))
      )}

      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => addExperience()}
      >
        <Plus className="size-4" />
        Add work experience
      </Button>
    </div>
  );
}
