"use client";

import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { editorSections } from "@/components/editor/editor-sections";
import { ReorderableSectionList } from "@/components/editor/reorderable-section-list";
import type { ReorderableEditorSection } from "@/components/editor/editor-sections";
import { useResumeStore } from "@/store/resume-store";
import type { ResumeSectionId } from "@/types/resume";

interface EditorSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  compact?: boolean;
  instructionsId: string;
}

export function EditorSidebar({
  activeSection,
  onSectionChange,
  compact = false,
  instructionsId,
}: EditorSidebarProps) {
  const sectionOrder = useResumeStore((state) => state.resume.sectionOrder);
  const reorderSections = useResumeStore((state) => state.reorderSections);
  const personalSection = editorSections.find(
    (section) => section.id === "personal",
  );
  const appearanceSection = editorSections.find(
    (section) => section.id === "appearance",
  );
  const sectionsById = useMemo(() => {
    const sections = editorSections.filter(
      (section): section is ReorderableEditorSection =>
        section.id !== "personal" && section.id !== "appearance",
    );

    const sectionsById = new Map<ResumeSectionId, ReorderableEditorSection>();
    for (const section of sections) {
      sectionsById.set(section.id, section);
    }
    return sectionsById;
  }, []);
  const orderedSections = useMemo(() => {
    const seen = new Set<string>();
    const ordered = sectionOrder.flatMap((sectionId) => {
      const section = sectionsById.get(sectionId);

      if (!section || seen.has(sectionId)) {
        return [];
      }

      seen.add(sectionId);
      return [section];
    });

    for (const section of sectionsById.values()) {
      if (!seen.has(section.id)) {
        ordered.push(section);
      }
    }

    return ordered;
  }, [sectionOrder, sectionsById]);

  function handleReorder(sectionIds: ResumeSectionId[]) {
    reorderSections(["personal", ...sectionIds]);
  }

  const PersonalIcon = personalSection?.icon;
  const AppearanceIcon = appearanceSection?.icon;

  return (
    <aside
      className={`flex h-full flex-col bg-card ${
        compact ? "" : "border-r border-border"
      }`}
    >
      {!compact && (
        <div className="border-b border-border px-5 py-4">
          <p className="text-sm font-semibold">Resume sections</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Build your professional profile
          </p>
        </div>
      )}

      <nav
        aria-label="Resume editing sections"
        className={`flex-1 overflow-y-auto ${compact ? "p-2" : "p-3"}`}
      >
        <div className="space-y-1">
          {personalSection && (
            <Button
              type="button"
              variant="ghost"
              title={personalSection.description}
              onClick={() => onSectionChange(personalSection.id)}
              aria-current={
                activeSection === personalSection.id ? "page" : undefined
              }
              className={`h-auto w-full justify-start gap-3 px-3 py-2.5 text-left font-normal ${
                activeSection === personalSection.id
                  ? "bg-primary/10 font-medium text-primary hover:bg-primary/15 hover:text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {PersonalIcon && <PersonalIcon className="size-4 shrink-0" />}
              <span className="min-w-0 flex-1 truncate">
                {personalSection.label}
              </span>
            </Button>
          )}
          <ReorderableSectionList
            sections={orderedSections}
            activeSection={activeSection}
            onSectionChange={onSectionChange}
            onReorder={handleReorder}
            instructionsId={instructionsId}
          />
          {appearanceSection && (
            <Button
              type="button"
              variant="ghost"
              title={appearanceSection.description}
              onClick={() => onSectionChange(appearanceSection.id)}
              aria-current={
                activeSection === appearanceSection.id ? "page" : undefined
              }
              className={`h-auto w-full justify-start gap-3 px-3 py-2.5 text-left font-normal ${
                activeSection === appearanceSection.id
                  ? "bg-primary/10 font-medium text-primary hover:bg-primary/15 hover:text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {AppearanceIcon && (
                <AppearanceIcon className="size-4 shrink-0" />
              )}
              <span className="min-w-0 flex-1 truncate">
                {appearanceSection.label}
              </span>
            </Button>
          )}
        </div>
      </nav>

      {!compact && (
        <div className="border-t border-border p-4">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Tip: Complete each section to build a stronger, more comprehensive
            resume.
          </p>
        </div>
      )}
    </aside>
  );
}
