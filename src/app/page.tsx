import { EditorHeader } from "@/components/layout/editor-header";
import { EditorWorkspace } from "@/components/editor/editor-workspace";

export default function HomePage() {
  return (
    <div className="app-shell flex h-screen flex-col overflow-hidden">
      <EditorHeader />
      <EditorWorkspace />
    </div>
  );
}
