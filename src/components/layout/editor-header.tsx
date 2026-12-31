import { ArrowDownToLine, Check, FileUser, Redo2, Undo2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EditorHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <FileUser className="size-5" />
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold tracking-tight">
            Resume Studio
          </p>
          <p className="hidden text-xs text-muted-foreground sm:block">
            Resume builder
          </p>
        </div>

        <div className="mx-2 hidden h-8 w-px bg-border md:block" />

        <div className="hidden min-w-0 md:block">
          <p className="truncate text-sm font-medium">Untitled Resume</p>
          <p className="text-xs text-muted-foreground">Draft</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <div className="hidden items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground sm:flex">
          <Check className="size-3.5 text-success" />
          <span>Local draft</span>
        </div>

        <div className="mx-1 hidden h-7 w-px bg-border sm:block" />

        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled
          aria-label="Undo"
          title="Undo will be available when editing is implemented"
          className="hidden sm:inline-flex"
        >
          <Undo2 />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled
          aria-label="Redo"
          title="Redo will be available when editing is implemented"
          className="hidden sm:inline-flex"
        >
          <Redo2 />
        </Button>

        <Button
          type="button"
          disabled
          title="PDF export will be implemented in a later milestone"
        >
          <ArrowDownToLine />
          <span className="hidden sm:inline">Download PDF</span>
        </Button>
      </div>
    </header>
  );
}
