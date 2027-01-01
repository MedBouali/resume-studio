"use client";

import { memo } from "react";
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

export const TemplateCard = memo(function TemplateCard({
  template,
  selected,
  onSelect,
}: TemplateCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`${template.name} template. ${template.description}${selected ? " Currently selected." : " Select template."}`}
      onClick={() => onSelect(template.id)}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        if (!event.repeat) onSelect(template.id);
      }}
      className={`group relative min-w-0 cursor-pointer overflow-hidden rounded-xl border bg-card text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
        selected
          ? "border-primary ring-2 ring-primary/20 shadow-md"
          : "border-border hover:border-primary/50"
      }`}
    >
      <TemplateThumbnail template={template.id} />

      {selected && (
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm"
        >
          <Check className="size-4" />
        </span>
      )}

      <div className="space-y-2.5 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-semibold">{template.name}</span>

          <div className="flex shrink-0 items-center gap-1.5">
            <Badge variant="outline" className="text-[10px]">
              {template.category}
            </Badge>
            {template.recommended && (
              <Badge variant="secondary" className="text-[10px]">
                Recommended
              </Badge>
            )}
          </div>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          {template.description}
        </p>
      </div>
    </article>
  );
});
