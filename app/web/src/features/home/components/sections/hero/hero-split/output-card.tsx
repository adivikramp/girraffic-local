import { TemplateThumb } from "@home/components/sections/shared/template-thumb";
import { HERO_SPLIT_SOURCE } from "@home/home.constants";
import type { OutputCardProps } from "@home/home.types";
import { cn } from "@utils/cn";

const OutputCard = ({ output, index }: OutputCardProps) => (
  <div
    className={cn(
      "relative h-full max-h-full rounded-xl border-2 border-black bg-white p-1 shadow-[4px_4px_0px_0px_#000]",
      index % 2 === 0 ? "-rotate-2" : "rotate-2",
    )}
  >
    <TemplateThumb
      template={HERO_SPLIT_SOURCE}
      label={output.platform}
      aspect={output.aspect}
      className={cn("h-full w-auto", output.className)}
    />
    <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full border border-black bg-white px-1.5 py-0.5 font-bold text-[7px] uppercase tracking-wider shadow-[1px_1px_0px_0px_#000]">
      {output.platform}
    </span>
  </div>
);

export { OutputCard };
