"use client";

import { ChevronDown, Eye, Pencil } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { EditorSidebar } from "@/components/layout/editor-sidebar";
import { EditorPanel } from "@/components/editor/editor-panel";
import { ResumePreview } from "@/components/preview/resume-preview";
import { useEditorWorkspace } from "@/hooks/use-editor-workspace";
import { cn } from "@/lib/utils";

export function EditorWorkspace() {
  const [mobileSectionsOpen, setMobileSectionsOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const {
    activeSection,
    currentSection,
    mobileView,
    setActiveSection,
    setMobileView,
  } = useEditorWorkspace();

  return (
    <main className="editor-workspace flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="shrink-0 border-b border-border bg-card px-4 py-2 lg:hidden">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          <Button
            type="button"
            variant={mobileView === "editor" ? "secondary" : "ghost"}
            onClick={() => setMobileView("editor")}
            aria-pressed={mobileView === "editor"}
            className={cn(
              "gap-2",
              mobileView === "editor" &&
                "bg-primary-foreground text-secondary-foreground",
            )}
          >
            <Pencil className="size-4" />
            Editor
          </Button>

          <Button
            type="button"
            variant={mobileView === "preview" ? "secondary" : "ghost"}
            onClick={() => setMobileView("preview")}
            aria-pressed={mobileView === "preview"}
            className={cn(
              "gap-2",
              mobileView === "preview" &&
                "bg-primary-foreground text-secondary-foreground",
            )}
          >
            <Eye className="size-4" />
            Preview
          </Button>
        </div>
        {mobileView === "editor" && (
          <div className="mt-2">
            <Button
              type="button"
              variant="outline"
              title="Choose a resume section"
              aria-label={
                mobileSectionsOpen
                  ? "Hide resume section navigation"
                  : `Choose a resume section. Current section: ${currentSection?.label ?? "none"}`
              }
              aria-expanded={mobileSectionsOpen}
              aria-controls="mobile-resume-sections"
              onClick={() => setMobileSectionsOpen((open) => !open)}
              className="w-full justify-between"
            >
              <span className="truncate">
                {currentSection?.label ?? "Choose a resume section"}
              </span>
              <ChevronDown
                className={`size-4 transition-transform ${
                  mobileSectionsOpen ? "rotate-180" : ""
                }`}
              />
            </Button>
            <div
              id="mobile-resume-sections"
              hidden={!mobileSectionsOpen}
              className="mt-2 h-64 max-h-[45vh] overflow-y-auto rounded-lg border border-border bg-card"
            >
              <EditorSidebar
                activeSection={activeSection}
                onSectionChange={(section) => {
                  setActiveSection(section);
                  setMobileSectionsOpen(false);
                }}
                compact
                instructionsId="mobile-section-reorder-instructions"
              />
            </div>
          </div>
        )}
      </div>

      <div
        className={cn(
          "editor-workspace-grid grid min-h-0 flex-1 grid-cols-1 overflow-hidden",
          sidebarCollapsed
            ? "lg:grid-cols-[88px_minmax(280px,1fr)_minmax(400px,55%)]"
            : "lg:grid-cols-[250px_minmax(280px,1fr)_minmax(400px,45%)]",
        )}
      >
        {/* Sidebar */}
        <div className="hidden min-h-0 overflow-y-auto lg:block">
          <EditorSidebar
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            collapsed={sidebarCollapsed}
            onToggleCollapse={() =>
              setSidebarCollapsed((collapsed) => !collapsed)
            }
            instructionsId="desktop-section-reorder-instructions"
          />
        </div>

        {/* Editor */}
        <div
          className={cn(
            "min-h-0 bg-card p-4 overflow-y-auto lg:p-6",
            mobileView === "editor" ? "block" : "hidden",
            "lg:block",
          )}
        >
          {currentSection && <EditorPanel section={currentSection} />}
        </div>

        {/* Preview */}
        <div
          className={cn(
            "preview-container min-h-0 overflow-y-auto",
            mobileView === "preview" ? "block" : "hidden",
            mobileView === "editor" && "preview-measurement",
            "lg:block",
          )}
        >
          <ResumePreview />
        </div>
      </div>
    </main>
  );
}
