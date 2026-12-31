"use client";

import { useResumeStore } from "@/store/resume-store";
import { ResumePage } from "./resume-page";

export function ResumePreview() {
  const resume = useResumeStore((state) => state.resume);

  return (
    <div className="h-full min-h-0 overflow-auto bg-muted/40 p-4 md:p-8 print:overflow-visible print:bg-white print:p-0">
      <ResumePage resume={resume} />
    </div>
  );
}
