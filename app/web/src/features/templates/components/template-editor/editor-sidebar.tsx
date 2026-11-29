"use client";

import type { EditorSidebarProps } from "@templates/templates.types";
import { Button } from "@ui/button";
import { useRouter } from "next/navigation";
import { FieldControl } from "./field-control";

const EditorSidebar = ({
  metadata,
  fields,
  format,
  onFieldChange,
}: EditorSidebarProps) => {
  const router = useRouter();

  return (
    <div className="hidden h-full w-80 shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-foreground bg-card shadow-[6px_6px_0px_0px_#000] lg:flex">
      {/* Header */}
      <div className="flex items-center gap-3 border-foreground border-b-2 bg-secondary px-5 py-4">
        <Button
          onClick={() => router.push("/templates")}
          variant="shadow-alt"
          size="icon"
        >
          ←
        </Button>
        <div className="min-w-0">
          <h2 className="truncate font-bold text-secondary-foreground">
            {metadata.name}
          </h2>
          <p className="font-medium text-secondary-foreground/70 text-xs">
            {format.width} × {format.height}
          </p>
        </div>
      </div>

      {/* Fields */}
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-6">
        {metadata.fields.map((field) => (
          <FieldControl
            key={field.key}
            field={field}
            value={fields[field.key] ?? ""}
            colorValue={fields[`${field.key}__color`]}
            onChange={onFieldChange}
          />
        ))}
      </div>
    </div>
  );
};

export { EditorSidebar };
