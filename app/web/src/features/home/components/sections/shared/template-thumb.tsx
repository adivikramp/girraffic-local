import { cn } from "@utils/cn";
import Image from "next/image";
import type { TemplateThumbProps } from "@/features/home/home.types";

const TemplateThumb = ({
  template,
  label,
  aspect = "square",
  className,
  priority = false,
  sizes = "(max-width: 640px) 50vw, 25vw",
}: TemplateThumbProps) => (
  <div
    className={cn(
      "relative w-full overflow-hidden rounded-lg border-2 border-black bg-[#111]",
      aspect === "square" ? "aspect-square" : "aspect-video",
      className,
    )}
  >
    <Image
      src={`/images/templates/${template}/${template}.png`}
      alt={label}
      fill
      quality={95}
      priority={priority}
      sizes={sizes}
      className="object-cover"
    />
  </div>
);

export { TemplateThumb };
