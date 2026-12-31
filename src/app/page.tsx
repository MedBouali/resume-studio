import { EditorHeader } from "@/components/layout/editor-header";
import { EditorWorkspace } from "@/components/editor/editor-workspace";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <EditorHeader />
      <EditorWorkspace />
    </div>
  );
}
