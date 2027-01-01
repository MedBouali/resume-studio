"use client";

import {
  AlertCircle,
  ArrowDownToLine,
  Check,
  FileUser,
  LoaderCircle,
  Redo2,
  Undo2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useResumeStore } from "@/store/resume-store";

export function EditorHeader() {
  const saveStatus = useResumeStore((state) => state.saveStatus);
  const canUndo = useResumeStore((state) => state.canUndo);
  const canRedo = useResumeStore((state) => state.canRedo);
  const undo = useResumeStore((state) => state.undo);
  const redo = useResumeStore((state) => state.redo);

  function handleDownloadPDF() {
    window.print();
  }

  const saveStatusContent = {
    unsaved: {
      label: "Unsaved changes",
      icon: <AlertCircle className="size-3.5 text-destructive" />,
      className: "text-destructive",
    },
    saving: {
      label: "Saving...",
      icon: <LoaderCircle className="size-3.5 animate-spin" />,
      className: "text-muted-foreground",
    },
    saved: {
      label: "Saved",
      icon: <Check className="size-3.5 text-success" />,
      className: "text-muted-foreground",
    },
    error: {
      label: "Save failed",
      icon: <AlertCircle className="size-3.5 text-destructive" />,
      className: "text-destructive",
    },
  };

  const status = saveStatusContent[saveStatus];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-4 sm:px-6">
      <div className="flex items-center gap-2">
        <FileUser className="size-6 text-primary" />
        <div>
          <p className="text-sm font-semibold">Resume Studio</p>
          <p className="text-xs text-muted-foreground">Untitled Resume</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div
          className={`hidden items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs sm:flex ${status.className}`}
          role="status"
          aria-live="polite"
        >
          {status.icon}
          <span>{status.label}</span>
        </div>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Undo"
            title="Undo"
            onClick={undo}
            disabled={!canUndo}
          >
            <Undo2 className="size-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Redo"
            title="Redo"
            onClick={redo}
            disabled={!canRedo}
          >
            <Redo2 className="size-4" />
          </Button>
        </div>

        <Button type="button" onClick={handleDownloadPDF}>
          <ArrowDownToLine />
          <span className="hidden sm:inline">Download PDF</span>
        </Button>
      </div>
    </header>
  );
}
