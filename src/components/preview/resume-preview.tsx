"use client";

import { useLayoutEffect, useRef } from "react";

import { useResumeStore } from "@/store/resume-store";
import { ResumePage } from "./resume-page";
import { renderResumePages } from "./resume-pagination";

export function ResumePreview() {
  const resume = useResumeStore((state) => state.resume);
  const sourceRef = useRef<HTMLDivElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const source =
      sourceRef.current?.querySelector<HTMLElement>(".resume-page");
    const pages = pagesRef.current;

    if (!source || !pages) return;

    let isActive = true;
    const updatePages = () => {
      if (isActive) renderResumePages(source, pages);
    };
    const resizeObserver = new ResizeObserver(updatePages);

    updatePages();
    resizeObserver.observe(source);

    const images = Array.from(source.querySelectorAll("img"));
    images.forEach((image) => image.addEventListener("load", updatePages));

    void document.fonts.ready.then(updatePages);

    return () => {
      isActive = false;
      resizeObserver.disconnect();
      images.forEach((image) => image.removeEventListener("load", updatePages));
    };
  }, [resume]);

  return (
    <div className="h-full min-h-0 overflow-auto bg-muted/40 px-4 py-4 md:px-8 md:py-8 print:overflow-visible print:bg-white print:p-0">
      <div
        ref={pagesRef}
        className="resume-preview-pages flex w-full min-w-max flex flex-col items-center gap-8 print:gap-0"
      />
      <div ref={sourceRef} className="resume-pagination-source" aria-hidden>
        <ResumePage resume={resume} />
      </div>
    </div>
  );
}
