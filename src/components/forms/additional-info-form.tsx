"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";

import { useResumeStore } from "@/store/resume-store";
import { useResumeFormSync } from "@/hooks/use-resume-form-sync";
import {
  additionalInfoSchema,
  type AdditionalInfoFormValues,
} from "@/lib/validation/additional-info";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import type { AdditionalInfo } from "@/types/resume";

interface AdditionalInfoEntryProps {
  entry: AdditionalInfo;
  index: number;
}

function AdditionalInfoEntry({ entry, index }: AdditionalInfoEntryProps) {
  const updateAdditionalInfo = useResumeStore(
    (state) => state.updateAdditionalInfo,
  );

  const removeAdditionalInfo = useResumeStore(
    (state) => state.removeAdditionalInfo,
  );

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<AdditionalInfoFormValues>({
    resolver: zodResolver(additionalInfoSchema),
    defaultValues: {
      title: entry.title,
      content: entry.content,
    },
    mode: "onBlur",
  });

  useResumeFormSync(reset, getValues, {
    title: entry.title,
    content: entry.content,
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <CardTitle className="text-base">Custom section {index + 1}</CardTitle>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Remove custom section ${index + 1}`}
          onClick={() => removeAdditionalInfo(entry.id)}
        >
          <Trash2 className="size-4 text-destructive" />
        </Button>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          onSubmit={handleSubmit(() => undefined)}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor={`additional-title-${entry.id}`}>
              Section title
            </Label>

            <Input
              id={`additional-title-${entry.id}`}
              placeholder="Awards and Achievements"
              aria-invalid={Boolean(errors.title)}
              {...register("title", {
                onChange: (event) =>
                  updateAdditionalInfo(entry.id, {
                    title: event.target.value,
                  }),
              })}
            />

            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`additional-content-${entry.id}`}>Content</Label>

            <Textarea
              id={`additional-content-${entry.id}`}
              placeholder="Describe your achievements, activities, or other relevant information..."
              rows={5}
              aria-invalid={Boolean(errors.content)}
              {...register("content", {
                onChange: (event) =>
                  updateAdditionalInfo(entry.id, {
                    content: event.target.value,
                  }),
              })}
            />

            {errors.content && (
              <p className="text-sm text-destructive">
                {errors.content.message}
              </p>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export function AdditionalInfoForm() {
  const additionalInfo = useResumeStore(
    (state) => state.resume.data.additionalInfo,
  );

  const addAdditionalInfo = useResumeStore((state) => state.addAdditionalInfo);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold">Additional information</h3>
          <p className="text-sm text-muted-foreground">
            Create custom sections for other relevant information.
          </p>
        </div>

        <Button type="button" onClick={() => addAdditionalInfo()}>
          <Plus className="mr-2 size-4" />
          Add section
        </Button>
      </div>

      {additionalInfo.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <p className="font-medium">No custom sections yet</p>

          <p className="mt-1 text-sm text-muted-foreground">
            Add awards, volunteering, publications, or other information.
          </p>

          <Button
            type="button"
            variant="outline"
            className="mt-4"
            onClick={() => addAdditionalInfo()}
          >
            <Plus className="mr-2 size-4" />
            Add your first section
          </Button>
        </div>
      ) : (
        additionalInfo.map((entry, index) => (
          <AdditionalInfoEntry key={entry.id} entry={entry} index={index} />
        ))
      )}
    </div>
  );
}
