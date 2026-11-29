import type { StepBadgeProps } from "@home/home.types";
import { cn } from "@utils/cn";

const StepBadge = ({ step, label, tone = "light", note }: StepBadgeProps) => (
  <div className="flex shrink-0 items-center gap-2">
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full border-2 border-black px-3 py-1 font-bold text-[10px] uppercase tracking-widest shadow-[2px_2px_0px_0px_#000]",
        tone === "primary" ? "bg-primary text-white" : "bg-white",
      )}
    >
      <span
        className={cn(
          "flex h-4 w-4 items-center justify-center rounded-full font-bold text-[9px]",
          tone === "primary" ? "bg-white text-primary" : "bg-black text-white",
        )}
      >
        {step}
      </span>
      {label}
    </span>
    {note && (
      <span className="text-[10px] text-muted-foreground italic">{note}</span>
    )}
  </div>
);

export { StepBadge };
