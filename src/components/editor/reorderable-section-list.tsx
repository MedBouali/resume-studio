"use client";

import { useState, type DragEvent, type KeyboardEvent } from "react";
import { GripVertical } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ReorderableEditorSection } from "@/components/editor/editor-sections";
import { cn } from "@/lib/utils";
import type { ResumeSectionId } from "@/types/resume";

interface ReorderableSectionListProps {
  sections: ReorderableEditorSection[];
  activeSection: string;
  onSectionChange: (section: string) => void;
  onReorder: (sectionIds: ResumeSectionId[]) => void;
  collapsed?: boolean;
  instructionsId: string;
}

type DropIndicator = {
  sectionId: string;
  position: "before" | "after";
};

export function ReorderableSectionList({
  sections,
  activeSection,
  onSectionChange,
  onReorder,
  collapsed = false,
  instructionsId,
}: ReorderableSectionListProps) {
  const [draggedSectionId, setDraggedSectionId] = useState<string | null>(null);
  const [dropIndicator, setDropIndicator] = useState<DropIndicator | null>(null);
  const [announcement, setAnnouncement] = useState("");

  function clearDragState() {
    setDraggedSectionId(null);
    setDropIndicator(null);
  }

  function moveSection(sectionId: string, offset: number) {
    const sourceIndex = sections.findIndex(
      (section) => section.id === sectionId,
    );
    const targetIndex = sourceIndex + offset;

    if (sourceIndex < 0 || targetIndex < 0 || targetIndex >= sections.length) {
      return;
    }

    const reordered = [...sections];
    const [section] = reordered.splice(sourceIndex, 1);
    reordered.splice(targetIndex, 0, section);
    onReorder(reordered.map((item) => item.id));
    setAnnouncement(
      `${section.label} moved to position ${targetIndex + 1} of ${sections.length}.`,
    );
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    sectionId: string,
  ) {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      moveSection(sectionId, event.key === "ArrowUp" ? -1 : 1);
    }
  }

  function handleDragStart(
    event: DragEvent<HTMLButtonElement>,
    sectionId: string,
  ) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", sectionId);
    setDraggedSectionId(sectionId);
  }

  function handleDragOver(
    event: DragEvent<HTMLDivElement>,
    sectionId: string,
  ) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";

    const bounds = event.currentTarget.getBoundingClientRect();
    const position =
      event.clientY < bounds.top + bounds.height / 2 ? "before" : "after";
    setDropIndicator({ sectionId, position });
  }

  function handleDrop(
    event: DragEvent<HTMLDivElement>,
    targetSectionId: string,
  ) {
    event.preventDefault();
    const draggedId =
      draggedSectionId ?? event.dataTransfer.getData("text/plain");
    const draggedIndex = sections.findIndex(
      (section) => section.id === draggedId,
    );
    const targetIndex = sections.findIndex(
      (section) => section.id === targetSectionId,
    );
    const bounds = event.currentTarget.getBoundingClientRect();
    const position =
      event.clientY < bounds.top + bounds.height / 2 ? "before" : "after";

    if (
      draggedIndex >= 0 &&
      targetIndex >= 0 &&
      draggedIndex !== targetIndex
    ) {
      const insertionIndex =
        targetIndex +
        (position === "after" ? 1 : 0) -
        (draggedIndex < targetIndex ? 1 : 0);
      const reordered = [...sections];
      const [section] = reordered.splice(draggedIndex, 1);
      reordered.splice(insertionIndex, 0, section);
      onReorder(reordered.map((item) => item.id));
    }

    clearDragState();
  }

  return (
    <div
      role="list"
      aria-label="Reorder resume sections"
      className="space-y-1"
    >
      <p id={instructionsId} className="sr-only">
        Drag a section by its handle to reorder it, or focus the handle and use
        the up and down arrow keys.
      </p>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
      {sections.map((section) => {
        const Icon = section.icon;
        const isActive = activeSection === section.id;
        const isDragging = draggedSectionId === section.id;
        const indicator = dropIndicator?.sectionId === section.id;

        return (
          <div
            key={section.id}
            role="listitem"
            onDragOver={(event) => handleDragOver(event, section.id)}
            onDrop={(event) => handleDrop(event, section.id)}
            className={cn(
              "relative flex items-center gap-1 rounded-lg transition-all duration-150",
              isDragging && "scale-[0.98] opacity-40",
              indicator &&
                dropIndicator?.position === "before" &&
                "before:absolute before:-top-1 before:left-2 before:right-2 before:h-0.5 before:rounded-full before:bg-primary",
              indicator &&
                dropIndicator?.position === "after" &&
                "after:absolute after:-bottom-1 after:left-2 after:right-2 after:h-0.5 after:rounded-full after:bg-primary",
            )}
          >
            <Button
              type="button"
              variant="ghost"
              title={section.label}
              onClick={() => onSectionChange(section.id)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "font-normal",
                collapsed
                  ? "size-9 flex-none justify-center p-0"
                  : "h-auto min-w-0 flex-1 justify-start gap-3 px-3 py-2.5 text-left",
                isActive
                  ? "bg-primary/10 font-medium text-primary hover:bg-primary/15 hover:text-primary"
                  : "text-muted-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span
                className={cn(
                  collapsed ? "sr-only" : "min-w-0 flex-1 truncate",
                )}
              >
                {section.label}
              </span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              draggable
              title={`Reorder ${section.label}`}
              aria-label={`Reorder ${section.label}`}
              aria-describedby={instructionsId}
              aria-keyshortcuts="ArrowUp ArrowDown"
              onKeyDown={(event) => handleKeyDown(event, section.id)}
              onDragStart={(event) => handleDragStart(event, section.id)}
              onDragEnd={clearDragState}
              className="cursor-grab touch-none text-muted-foreground active:cursor-grabbing"
            >
              <GripVertical className="size-4" />
            </Button>
          </div>
        );
      })}
    </div>
  );
}
