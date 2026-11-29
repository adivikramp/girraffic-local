import type { TemplateCardProps } from "@templates/templates.types";
import { Button } from "@ui/button";
import Image from "next/image";
import Link from "next/link";

const TemplateCard = ({ template }: TemplateCardProps) => {
  return (
    <Link href={`/templates/playground/${template.id}`} className="group block">
      <div className="template-card-shell">
        {/* Thumbnail */}
        <div className="relative aspect-1200/627 overflow-hidden border-foreground border-b-2 bg-[#1a1a1a]">
          <Image
            src={`/images/templates/${template.id}/${template.id}.png`}
            alt={template.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="template-card-tag">{template.tag}</span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-6 px-4 py-5 sm:py-6 md:py-8">
          <div className="flex flex-1 flex-col gap-1">
            <h3 className="font-bold text-foreground text-sm sm:text-base">
              {template.name}
            </h3>
            <p className="text-[11px] text-muted-foreground sm:text-xs">
              {template.description}
            </p>
          </div>
          <Button
            variant="shadow"
            size="sm"
            className="pointer-events-none w-max px-8"
            tabIndex={-1}
          >
            Customise
          </Button>
        </div>
      </div>
    </Link>
  );
};

export { TemplateCard };
