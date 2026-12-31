import { Sparkles } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

interface EditorPanelProps {
  sectionLabel: string;
  sectionDescription: string;
}

export function EditorPanel({
  sectionLabel,
  sectionDescription,
}: EditorPanelProps) {
  return (
    <section className="min-h-0 overflow-y-auto bg-background">
      <div className="mx-auto max-w-2xl p-5 sm:p-8">
        <div className="mb-8">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Resume editor
          </p>

          <h1 className="text-2xl font-semibold tracking-tight">
            {sectionLabel}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {sectionDescription}
          </p>
        </div>

        <Card className="border-dashed shadow-none">
          <CardContent className="flex flex-col items-center p-6 text-center sm:p-8">
            <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Sparkles className="size-5" />
            </div>

            <h2 className="text-base font-semibold">
              Your {sectionLabel.toLowerCase()} section
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              This editing area is ready. We`ll add the actual form fields,
              validation, and resume data management in the next implementation
              steps.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
