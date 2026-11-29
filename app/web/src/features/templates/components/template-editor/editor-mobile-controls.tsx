"use client";

import { useTemplateStore } from "@templates/store/templates-store";
import { FORMATS } from "@templates/templates.constants";
import type {
  EditorMobileControlsProps,
  FormatId,
} from "@templates/templates.types";
import { Button } from "@ui/button";
import { Label } from "@ui/label";
import { Download, Pencil, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { FieldControl } from "./field-control";

const EditorMobileControls = ({
  metadata,
  fields,
  activeFormat,
  downloading,
  onFieldChange,
  onFormatChange,
  onDownload,
}: EditorMobileControlsProps) => {
  const open = useTemplateStore((s) => s.mobileSheet);
  const openSheet = useTemplateStore((s) => s.openSheet);
  const close = useTemplateStore((s) => s.closeSheet);

  return (
    <div className="lg:hidden">
      {/* Floating buttons */}
      <Button
        onClick={() => openSheet("fields")}
        variant="shadow-alt"
        className="absolute bottom-5 left-5 z-30 h-12 gap-2 px-4"
      >
        <Pencil size={18} />
        Edit
      </Button>

      <Button
        onClick={() => openSheet("export")}
        variant="shadow"
        className="absolute right-5 bottom-5 z-30 h-12 gap-2 px-4"
      >
        <Download size={18} />
        Export
      </Button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.button
              type="button"
              aria-label="Close panel"
              onClick={close}
              className="fixed inset-0 z-40 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Sheet */}
            <motion.div
              className="fixed inset-x-0 bottom-0 z-50 flex max-h-[80vh] flex-col bg-card"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              {/* Sheet header */}
              <div className="flex items-center justify-between border-foreground border-b-2 bg-secondary px-5 py-4">
                <h2 className="font-bold text-secondary-foreground">
                  {open === "fields" ? "Edit fields" : "Download"}
                </h2>
                <Button
                  onClick={close}
                  variant="shadow-alt"
                  size="icon"
                  aria-label="Close"
                >
                  <X size={18} />
                </Button>
              </div>

              {/* Sheet body */}
              <div className="flex flex-col gap-5 overflow-y-auto p-5">
                {open === "fields" ? (
                  metadata.fields.map((field) => (
                    <FieldControl
                      key={field.key}
                      field={field}
                      value={fields[field.key] ?? ""}
                      colorValue={fields[`${field.key}__color`]}
                      onChange={onFieldChange}
                    />
                  ))
                ) : (
                  <>
                    <div className="flex flex-col gap-1.5">
                      <Label variant="caps">Format</Label>
                      <div className="flex flex-col gap-2">
                        {FORMATS.map((f) => (
                          <Button
                            key={f.id}
                            variant={
                              activeFormat === f.id ? "chip-active" : "chip"
                            }
                            onClick={() => onFormatChange(f.id as FormatId)}
                            className="h-auto w-full flex-col items-start gap-1.5 rounded-lg px-3 py-3 text-left"
                          >
                            <span className="block font-bold text-sm">
                              {f.label}
                            </span>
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
                      <Label variant="caps">Download as</Label>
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
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export { EditorMobileControls };
