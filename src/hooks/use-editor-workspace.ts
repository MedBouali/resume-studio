"use client";

import { useState } from "react";

import { editorSections } from "@/components/editor/editor-sections";

export type MobileView = "editor" | "preview";

export function useEditorWorkspace() {
  const [activeSection, setActiveSection] = useState("personal");
  const [mobileView, setMobileView] = useState<MobileView>("editor");

  const currentSection = editorSections.find(
    (section) => section.id === activeSection,
  );

  return {
    activeSection,
    currentSection,
    mobileView,
    setActiveSection,
    setMobileView,
  };
}
