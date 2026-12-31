"use client";

import { Check } from "lucide-react";

import type { ResumeTemplate } from "@/types/resume";
import type { ResumeTemplateConfig } from "@/lib/constants/resume-templates";

import { Badge } from "@/components/ui/badge";
import { TemplateThumbnail } from "./template-thumbnail";

interface TemplateCardProps {
  template: ResumeTemplateConfig;
  selected: boolean;
  onSelect: (template: ResumeTemplate) => void;
}

export function TemplateCard({
  template,
  selected,
  onSelect,
}: TemplateCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(template.id)}
      aria-pressed={selected}
      className={`group relative min-w-0 overflow-hidden rounded-xl border bg-card text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
        selected
          ? "border-primary ring-2 ring-primary/20"
          : "border-border hover:border-primary/50"
      }`}
    >
      <TemplateThumbnail template={template.id} />

      {selected && (
        <span className="absolute right-3 top-3 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-4" />
        </span>
      )}

      <div className="space-y-2 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold">{template.name}</span>

          {template.recommended && (
            <Badge variant="secondary" className="text-[10px]">
              Recommended
            </Badge>
          )}
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          {template.description}
        </p>

        <span
          className={`inline-flex items-center text-xs font-medium ${
            selected ? "text-primary" : "text-muted-foreground"
          }`}
        >
          {selected ? "Currently selected" : "Select template"}
        </span>
      </div>
    </button>
  );
}
