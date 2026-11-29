"use client";

import type { FieldControlProps } from "@templates/templates.types";
import { Input } from "@ui/input";
import { Label } from "@ui/label";
import { Textarea } from "@ui/textarea";

const ColorSwatch = ({
  value,
  onChange,
  title,
}: {
  value: string;
  onChange: (value: string) => void;
  title?: string;
}) => (
  <div
    title={title}
    className="relative h-9 w-9 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]"
  >
    <div className="absolute inset-0" style={{ backgroundColor: value }} />
    <Input
      type="color"
      value={value || "#000000"}
      onChange={(e) => onChange(e.target.value)}
      className="absolute inset-0 h-full w-full cursor-pointer border-0 p-0 opacity-0 shadow-none"
    />
  </div>
);

const FieldControl = ({
  field,
  value,
  colorValue,
  onChange,
}: FieldControlProps) => {
  const { key, label, type, color } = field;
  const id = `field-${key}`;
  const colorKey = `${key}__color`;

  /*
  Color picker field (brand / background)
  */
  if (type === "color") {
    return (
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id} variant="caps">
          {label}
        </Label>
        <div className="flex items-center gap-2 rounded-2xl border-2 border-black bg-white px-2 py-1.5 shadow-[3px_3px_0px_0px_#000]">
          <div className="relative h-7 w-7 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 border-black">
            <div
              className="absolute inset-0"
              style={{ backgroundColor: value }}
            />
            <Input
              type="color"
              value={value || "#000000"}
              onChange={(e) => onChange(key, e.target.value)}
              className="absolute inset-0 h-full w-full cursor-pointer border-0 p-0 opacity-0 shadow-none"
            />
          </div>
          <Input
            id={id}
            type="text"
            value={value}
            onChange={(e) => onChange(key, e.target.value)}
            maxLength={7}
            spellCheck={false}
            className="h-7 border-0 bg-transparent font-mono uppercase shadow-none focus-visible:translate-x-0 focus-visible:translate-y-0 focus-visible:ring-0"
          />
        </div>
      </div>
    );
  }

  const swatch = color ? (
    <ColorSwatch
      value={colorValue ?? color.default}
      onChange={(v) => onChange(colorKey, v)}
      title={`${label} color`}
    />
  ) : null;

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} variant="caps">
        {label}
      </Label>

      {type === "textarea" ? (
        <div className="flex items-start gap-2">
          <Textarea
            id={id}
            variant="shadow"
            value={value}
            onChange={(e) => onChange(key, e.target.value)}
            rows={3}
            className="flex-1"
          />
          {swatch}
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Input
            id={id}
            variant="shadow"
            type="text"
            value={value}
            onChange={(e) => onChange(key, e.target.value)}
            placeholder={type === "image" ? "https://…" : undefined}
            className="flex-1"
          />
          {swatch}
        </div>
      )}
    </div>
  );
};

export { FieldControl };
