import type { ResumeTemplate } from "@/types/resume";

interface TemplateThumbnailProps {
  template: ResumeTemplate;
}

function Line({
  width = "100%",
  className = "",
}: {
  width?: string;
  className?: string;
}) {
  return (
    <div
      className={`h-1.5 rounded-full bg-slate-200 ${className}`}
      style={{ width }}
    />
  );
}

function SectionLines() {
  return (
    <div className="space-y-2">
      <Line width="35%" className="bg-slate-400" />
      <Line width="100%" />
      <Line width="85%" />
      <Line width="65%" />
    </div>
  );
}

export function TemplateThumbnail({ template }: TemplateThumbnailProps) {
  return (
    <div className="flex aspect-[210/155] w-full justify-center overflow-hidden bg-slate-100 p-4">
      <div className="h-full w-[72%] overflow-hidden rounded-sm bg-white p-3 shadow-sm">
        {template === "modern" && (
          <div className="space-y-3">
            <div className="border-b-2 border-blue-600 pb-3">
              <Line width="65%" className="h-3 bg-slate-800" />
              <Line width="40%" className="mt-2 bg-blue-400" />
              <div className="mt-3 flex gap-2">
                <Line width="25%" />
                <Line width="25%" />
                <Line width="25%" />
              </div>
            </div>
            <SectionLines />
            <SectionLines />
            <SectionLines />
          </div>
        )}

        {template === "classic" && (
          <div className="space-y-3 font-serif">
            <div className="border-b-2 border-slate-700 pb-3 text-center">
              <Line width="65%" className="mx-auto h-3 bg-slate-800" />
              <Line width="45%" className="mx-auto mt-2" />
              <Line width="75%" className="mx-auto mt-3" />
            </div>
            <SectionLines />
            <SectionLines />
            <SectionLines />
          </div>
        )}

        {template === "minimal" && (
          <div className="space-y-4">
            <div className="pb-3">
              <Line width="70%" className="h-3 bg-slate-800" />
              <Line width="45%" className="mt-2" />
            </div>
            <SectionLines />
            <SectionLines />
            <SectionLines />
          </div>
        )}

        {template === "creative" && (
          <div className="space-y-3">
            <div className="rounded-sm bg-indigo-700 p-3">
              <Line width="75%" className="h-3 bg-white" />
              <Line width="45%" className="mt-2 bg-indigo-300" />
            </div>
            <SectionLines />
            <SectionLines />
            <SectionLines />
          </div>
        )}

        {template === "executive" && (
          <div className="space-y-3">
            <div className="border-l-[3px] border-amber-600 py-2 pl-3">
              <Line width="75%" className="h-3 bg-slate-800" />
              <Line width="45%" className="mt-2" />
              <Line width="85%" className="mt-3" />
            </div>
            <SectionLines />
            <SectionLines />
            <SectionLines />
          </div>
        )}

        {template === "two-column" && (
          <div className="flex h-full gap-2">
            <div className="w-[34%] space-y-3 border-r border-slate-200 pr-2">
              <Line width="90%" className="h-3 bg-slate-700" />
              <Line width="80%" />
              <SectionLines />
              <SectionLines />
            </div>
            <div className="flex-1 space-y-3">
              <Line width="80%" className="h-3 bg-slate-800" />
              <SectionLines />
              <SectionLines />
              <SectionLines />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
