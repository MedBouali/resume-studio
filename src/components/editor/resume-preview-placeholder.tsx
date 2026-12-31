export function ResumePreviewPlaceholder() {
  return (
    <section
      aria-label="Resume preview"
      className="min-h-0 overflow-y-auto border-l border-border bg-muted/50 p-4 sm:p-6"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <div className="mb-4 flex w-full items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Live preview</h2>
            <p className="text-xs text-muted-foreground">
              A4 document · Preview
            </p>
          </div>

          <span className="rounded-md border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground">
            100%
          </span>
        </div>

        <div className="w-full max-w-[520px] bg-white text-slate-900 shadow-lg">
          <div className="aspect-[210/297] w-full overflow-hidden p-[8%]">
            <div className="border-b-2 border-slate-900 pb-5">
              <div className="h-5 w-2/3 rounded-sm bg-slate-200" />
              <div className="mt-3 h-2 w-1/2 rounded-sm bg-slate-100" />
              <div className="mt-2 h-2 w-3/4 rounded-sm bg-slate-100" />
            </div>

            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="mt-7 space-y-3">
                <div className="h-2 w-1/4 rounded-sm bg-slate-300" />
                <div className="h-1.5 w-full rounded-sm bg-slate-100" />
                <div className="h-1.5 w-full rounded-sm bg-slate-100" />
                <div className="h-1.5 w-5/6 rounded-sm bg-slate-100" />
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Your resume preview will appear here as you add information.
        </p>
      </div>
    </section>
  );
}
