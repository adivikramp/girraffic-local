"use client";

import { FORMATS } from "@templates/templates.constants";
import type { FormatId, FormatToolbarProps } from "@templates/templates.types";
import { Button } from "@ui/button";
import { Label } from "@ui/label";

const FormatToolbar = ({
  activeFormat,
  downloading,
  onFormatChange,
  onDownload,
}: FormatToolbarProps) => {
  return (
    <div className="absolute top-0 hidden w-full justify-between gap-4 rounded-t-2xl border-foreground border-b-2 bg-card/90 p-5 backdrop-blur-sm lg:flex">
      <div className="flex flex-col gap-1.5">
        <Label variant="caps">Format</Label>
        <div className="flex gap-2">
          {FORMATS.map((f) => (
            <Button
              key={f.id}
              variant={activeFormat === f.id ? "chip-active" : "chip"}
              onClick={() => onFormatChange(f.id as FormatId)}
              className="h-auto flex-col items-start gap-1.5 rounded-lg px-3 py-3 text-left"
            >
              <span className="block font-bold text-sm">{f.label}</span>
              <span className="flex gap-x-6 font-normal text-xs opacity-80">
                <span>{f.sub}</span>
                <span className="tabular-nums">
                  {f.width}×{f.height}
                </span>
              </span>
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label variant="caps" className="justify-center">
          Download as
        </Label>
        <div className="flex gap-2">
          <Button
            variant="shadow-alt"
            onClick={() => onDownload("image/png")}
            disabled={downloading}
            className="flex-1"
          >
            PNG
          </Button>
          <Button
            variant="shadow-alt"
            onClick={() => onDownload("image/jpeg")}
            disabled={downloading}
            className="flex-1"
          >
            JPEG
          </Button>
        </div>
      </div>
    </div>
  );
};

export { FormatToolbar };
