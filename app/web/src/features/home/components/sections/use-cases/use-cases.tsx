import { TemplateThumb } from "@home/components/sections/shared/template-thumb";
import { SPANS, USE_CASES } from "@home/home.constants";

const UseCasesSection = () => {
  return (
    <div className="grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-4 sm:gap-5 md:auto-rows-[220px] lg:auto-rows-[240px]">
      {USE_CASES.map((uc, i) => {
        const feature = i === 0;
        return (
          <div
            key={uc.title}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-black p-4 shadow-[6px_6px_0px_0px_#000] transition-transform duration-200 hover:translate-x-1 hover:translate-y-1 hover:shadow-none ${SPANS[i % SPANS.length]}`}
            style={{ background: uc.color }}
          >
            <div className="relative z-10">
              <span className="inline-flex rounded-full border-2 border-black bg-white px-2 py-0.5 font-bold text-[8px] text-foreground uppercase tracking-wide shadow-[2px_2px_0px_0px_#000]">
                {uc.tag}
              </span>
              <h3 className="mt-1 font-extrabold font-heading text-foreground text-lg leading-tight">
                {uc.title}
              </h3>
              <p className="max-w-xs font-medium text-foreground/80 text-sm">
                {uc.blurb}
              </p>
            </div>

            {/* Rotated Image */}
            <div
              className={`relative z-10 mt-3 rotate-3 self-end rounded-lg border-2 border-black bg-white p-1 shadow-[4px_4px_0px_0px_#000] transition-transform group-hover:rotate-0 ${feature ? "w-1/2" : "w-2/3"}`}
            >
              <TemplateThumb
                template={uc.template}
                label={uc.title}
                aspect={feature ? "square" : "video"}
                sizes={
                  feature
                    ? "(max-width: 640px) 60vw, 35vw"
                    : "(max-width: 640px) 40vw, 22vw"
                }
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export { UseCasesSection };
