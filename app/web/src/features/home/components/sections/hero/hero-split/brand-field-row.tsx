import type { BrandField, BrandFieldRowProps } from "@home/home.types";

const BrandFieldValue = ({ field }: { field: BrandField }) => {
  if (field.kind === "brand") {
    return (
      <span className="flex items-center gap-1.5 truncate font-semibold text-[11px] text-foreground">
        <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-black bg-primary" />
        {field.text}
      </span>
    );
  }

  if (field.kind === "colors") {
    return (
      <span className="flex gap-1">
        {field.colors?.map((color) => (
          <span
            key={color}
            className={`h-3.5 w-3.5 rounded border border-black ${color}`}
          />
        ))}
      </span>
    );
  }

  return (
    <span className="truncate font-semibold text-[11px] text-foreground">
      {field.text}
    </span>
  );
};

const BrandFieldRow = ({ field }: BrandFieldRowProps) => (
  <div className="flex items-center gap-2 rounded-md border-2 border-black bg-white px-2 py-1">
    <span className="w-9 shrink-0 font-bold text-[7px] text-muted-foreground uppercase tracking-wider">
      {field.label}
    </span>
    <BrandFieldValue field={field} />
  </div>
);

export { BrandFieldRow };
