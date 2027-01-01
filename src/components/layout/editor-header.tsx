"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowDownToLine,
  Check,
  FileTextSparkles,
  LoaderCircle,
  Redo2,
  Undo2,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useResumeStore } from "@/store/resume-store";

export function EditorHeader() {
  const resumeName = useResumeStore((state) => state.resume.name);
  const setResumeName = useResumeStore((state) => state.setResumeName);
  const saveStatus = useResumeStore((state) => state.saveStatus);
  const canUndo = useResumeStore((state) => state.canUndo);
  const canRedo = useResumeStore((state) => state.canRedo);
  const undo = useResumeStore((state) => state.undo);
  const redo = useResumeStore((state) => state.redo);
  const [isRenaming, setIsRenaming] = useState(false);
  const [draftName, setDraftName] = useState(resumeName);
  const [nameError, setNameError] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = `${resumeName} | Resume Works`;
  }, [resumeName]);

  useEffect(() => {
    if (isRenaming) {
      nameInputRef.current?.focus();
      nameInputRef.current?.select();
    }
  }, [isRenaming]);

  function handleDownloadPDF() {
    window.print();
  }

  function handleStartRename() {
    setDraftName(resumeName);
    setNameError("");
    setIsRenaming(true);
  }

  function handleSaveName() {
    const trimmedName = draftName.trim();

    if (!trimmedName) {
      setNameError("Resume name cannot be empty.");
      nameInputRef.current?.focus();
      return;
    }

    setResumeName(trimmedName);
    setNameError("");
    setIsRenaming(false);
  }

  function handleCancelRename() {
    setDraftName(resumeName);
    setNameError("");
    setIsRenaming(false);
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
        <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-violet-600 text-primary-foreground shadow-sm">
          <FileTextSparkles className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold">Resume Works</p>
          {isRenaming ? (
            <div className="flex items-center gap-1">
              <Input
                ref={nameInputRef}
                value={draftName}
                onChange={(event) => {
                  setDraftName(event.target.value);
                  setNameError("");
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleSaveName();
                  } else if (event.key === "Escape") {
                    handleCancelRename();
                  }
                }}
                aria-label="Resume name"
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? "resume-name-error" : undefined}
                className="h-7 w-40 px-2 text-xs"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Save resume name"
                onClick={handleSaveName}
              >
                <Check />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Cancel renaming"
                onClick={handleCancelRename}
              >
                <X />
              </Button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleStartRename}
              className="max-w-full truncate text-left text-xs text-muted-foreground hover:text-foreground"
              aria-label={`Rename resume: ${resumeName}`}
              title="Click to rename"
            >
              {resumeName}
            </button>
          )}
          {nameError && (
            <p
              id="resume-name-error"
              className="text-xs text-destructive"
              role="alert"
            >
              {nameError}
            </p>
          )}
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
