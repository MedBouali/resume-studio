"use client";

import { useState, type KeyboardEvent } from "react";
import { Plus, X, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResumeStore } from "@/store/resume-store";

export function SkillsForm() {
  const skills = useResumeStore((state) => state.resume.data.skills);
  const addSkill = useResumeStore((state) => state.addSkill);
  const removeSkill = useResumeStore((state) => state.removeSkill);

  const [newSkill, setNewSkill] = useState("");
  const [error, setError] = useState("");

  function handleAddSkill() {
    const normalizedSkill = newSkill.trim();

    if (!normalizedSkill) {
      setError("Enter a skill before adding it.");
      return;
    }

    if (
      skills.some(
        (skill) => skill.toLowerCase() === normalizedSkill.toLowerCase(),
      )
    ) {
      setError("This skill has already been added.");
      return;
    }

    addSkill(normalizedSkill);
    setNewSkill("");
    setError("");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddSkill();
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="new-skill">Add a skill</Label>

        <div className="flex gap-2">
          <Input
            id="new-skill"
            value={newSkill}
            onChange={(event) => {
              setNewSkill(event.target.value);
              setError("");
            }}
            onKeyDown={handleKeyDown}
            placeholder="e.g. React, Project Management..."
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "skill-error" : undefined}
          />

          <Button type="button" onClick={handleAddSkill} aria-label="Add skill">
            <Plus className="size-4" />
            <span className="hidden sm:inline">Add</span>
          </Button>
        </div>

        {error && (
          <p id="skill-error" className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}

        <p className="text-xs text-muted-foreground">
          Press Enter or click Add to include a skill.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Your skills</Label>
          <span className="text-xs text-muted-foreground">
            {skills.length} {skills.length === 1 ? "skill" : "skills"}
          </span>
        </div>

        {skills.length === 0 ? (
          <div className="rounded-lg border border-dashed p-8 text-center">
            <Sparkles className="mx-auto size-8 text-muted-foreground" />
            <p className="mt-3 text-sm font-medium">No skills added yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Add technical skills, tools, and professional strengths.
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="gap-1.5 px-3 py-1.5 text-sm"
              >
                {skill}

                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  aria-label={`Remove ${skill}`}
                  className="rounded-full outline-none hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-3.5" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
