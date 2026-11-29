import { GALLERY_TEMPLATES } from "@templates/templates.constants";
import { TemplateCard } from "./template-card";

const TemplateGallery = () => {
  return (
    <div className="gallery-shell">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between md:mb-10">
        <div className="flex flex-col gap-2 sm:gap-3">
          <span className="gallery-badge">Templates</span>
          <h1 className="font-bold text-3xl text-foreground tracking-tight sm:text-4xl md:text-5xl">
            Pick a template.
            <br />
            <span className="text-primary">Make it yours.</span>
          </h1>
          <p className="max-w-md font-medium text-body text-xs sm:text-sm">
            Customise any template with your text, colors and images - then
            download in every format you need.
          </p>
        </div>
        <div className="gallery-count">
          <span className="font-bold text-2xl text-foreground tabular-nums sm:text-3xl">
            {GALLERY_TEMPLATES.length}
          </span>
          <span className="font-semibold text-[10px] text-muted-foreground uppercase leading-tight sm:text-xs">
            ready
            <br />
            templates
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {GALLERY_TEMPLATES.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>
    </div>
  );
};

export { TemplateGallery };
