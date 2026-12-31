"use client";

import { Button } from "@/components/ui/button";
import { editorSections } from "@/components/editor/editor-sections";

interface EditorSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function EditorSidebar({
  activeSection,
  onSectionChange,
}: EditorSidebarProps) {
  return (
    <aside className="flex h-full flex-col border-r border-border bg-card">
      <div className="border-b border-border px-5 py-4">
        <p className="text-sm font-semibold">Resume sections</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Build your professional profile
        </p>
      </div>

      <nav
        aria-label="Resume editing sections"
        className="flex-1 space-y-1 overflow-y-auto p-3"
      >
        {editorSections.map((section) => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;

          return (
            <Button
              key={section.id}
              type="button"
              variant="ghost"
              onClick={() => onSectionChange(section.id)}
              aria-current={isActive ? "page" : undefined}
              className={`h-auto w-full justify-start gap-3 px-3 py-2.5 text-left font-normal ${
                isActive
                  ? "bg-primary/10 font-medium text-primary hover:bg-primary/15 hover:text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <Icon className="size-4 shrink-0" />
              <span className="min-w-0 flex-1 truncate">{section.label}</span>
            </Button>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <p className="text-xs leading-relaxed text-muted-foreground">
          Tip: Complete each section to build a stronger, more comprehensive
          resume.
        </p>
      </div>
    </aside>
  );
}
