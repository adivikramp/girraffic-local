"use client";

import { useTemplateEditor } from "@templates/hooks/use-template-editor";
import { useParams } from "next/navigation";
import { EditorMobileControls } from "./editor-mobile-controls";
import { EditorSidebar } from "./editor-sidebar";
import { FormatToolbar } from "./format-toolbar";
import { PreviewCanvas } from "./preview-canvas";

const TemplateEditor = () => {
  const params = useParams();
  const templateId = params.templateId as string;

  const {
    metadata,
    fields,
    activeFormat,
    downloading,
    format,
    scale,
    setActiveFormat,
    handleFieldChange,
    handleDownload,
  } = useTemplateEditor(templateId);

  if (!metadata) {
    return (
      <div className="flex h-screen items-center justify-center text-muted-foreground text-sm">
        Loading template…
      </div>
    );
  }

  return (
    <div className="-mx-4 sm:-mx-8 lg:-mx-28 mt-4 flex h-[calc(100vh-8rem)] gap-x-6 overflow-hidden rounded-2xl border-2 border-foreground bg-secondary/30 p-3 shadow-[6px_6px_0px_0px_#000] lg:mt-8 lg:p-6">
      <EditorSidebar
        metadata={metadata}
        fields={fields}
        format={format}
        onFieldChange={handleFieldChange}
      />

      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl border-2 border-foreground bg-card lg:pt-34 lg:pb-1"
        style={{
          backgroundImage:
            "radial-gradient(var(--border) 1.5px, transparent 1.5px)",
          backgroundSize: "22px 22px",
        }}
      >
        <FormatToolbar
          activeFormat={activeFormat}
          downloading={downloading}
          onFormatChange={setActiveFormat}
          onDownload={handleDownload}
        />

        <PreviewCanvas
          templateId={templateId}
          format={format}
          activeFormatId={activeFormat}
          scale={scale}
        />

        <EditorMobileControls
          metadata={metadata}
          fields={fields}
          activeFormat={activeFormat}
          downloading={downloading}
          onFieldChange={handleFieldChange}
          onFormatChange={setActiveFormat}
          onDownload={handleDownload}
        />
      </div>
    </div>
  );
};

export { TemplateEditor };
