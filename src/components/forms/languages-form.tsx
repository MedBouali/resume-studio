"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Languages, Plus, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResumeStore } from "@/store/resume-store";
import { useResumeFormSync } from "@/hooks/use-resume-form-sync";
import { LANGUAGE_PROFICIENCY_LEVELS } from "@/lib/constants/language-proficiency";
import {
  languageSchema,
  type LanguageFormValues,
} from "@/lib/validation/language";
import type { ResumeLanguage } from "@/types/resume";

interface LanguageEntryProps {
  language: ResumeLanguage;
}

function LanguageEntry({ language }: LanguageEntryProps) {
  const updateLanguage = useResumeStore((state) => state.updateLanguage);
  const removeLanguage = useResumeStore((state) => state.removeLanguage);

  const {
    register,
    getValues,
    reset,
    formState: { errors },
  } = useForm<LanguageFormValues>({
    resolver: zodResolver(languageSchema),
    defaultValues: {
      name: language.name,
      proficiency: language.proficiency as LanguageFormValues["proficiency"],
    },
    mode: "onBlur",
  });

  useResumeFormSync(reset, getValues, {
    name: language.name,
    proficiency: language.proficiency as LanguageFormValues["proficiency"],
  });

  return (
    <Card>
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-2">
            <Label htmlFor={`language-name-${language.id}`}>Language</Label>

            <Input
              id={`language-name-${language.id}`}
              placeholder="e.g. English"
              aria-invalid={Boolean(errors.name)}
              {...register("name", {
                onChange: (event) =>
                  updateLanguage(language.id, {
                    name: event.target.value,
                  }),
              })}
            />

            {errors.name && (
              <p className="text-sm text-destructive" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="mt-7 shrink-0"
            aria-label={`Remove ${language.name || "language"}`}
            onClick={() => removeLanguage(language.id)}
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>

        <div className="space-y-2">
          <Label htmlFor={`language-level-${language.id}`}>Proficiency</Label>

          <select
            id={`language-level-${language.id}`}
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
            {...register("proficiency", {
              onChange: (event) =>
                updateLanguage(language.id, {
                  proficiency: event.target.value,
                }),
            })}
          >
            {LANGUAGE_PROFICIENCY_LEVELS.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </select>
        </div>
      </CardContent>
    </Card>
  );
}

export function LanguagesForm() {
  const languages = useResumeStore((state) => state.resume.data.languages);
  const addLanguage = useResumeStore((state) => state.addLanguage);

  return (
    <div className="space-y-4">
      {languages.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <Languages className="mx-auto size-8 text-muted-foreground" />
          <h3 className="mt-3 text-sm font-medium">No languages added yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Add the languages you speak and your proficiency levels.
          </p>
        </div>
      ) : (
        languages.map((language) => (
          <LanguageEntry key={language.id} language={language} />
        ))
      )}

      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() =>
          addLanguage({
            proficiency: "intermediate",
          })
        }
      >
        <Plus className="size-4" />
        Add language
      </Button>
    </div>
  );
}
