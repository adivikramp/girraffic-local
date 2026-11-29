"use client";

import { HERO_BRAND_FIELDS, HERO_OUTPUTS } from "@home/home.constants";
import { Button } from "@ui/button";
import { useWaitlistStore } from "@waitlist/store/waitlist-store";
import { useTranslations } from "next-intl";
import { BrandFieldRow } from "./brand-field-row";
import { OutputCard } from "./output-card";
import { SourceCard } from "./source-card";
import { StepBadge } from "./step-badge";

const HeroSplitDesktop = () => {
  const { openWaitlist } = useWaitlistStore();
  const t = useTranslations("home.hero");
  const tc = useTranslations("common");

  return (
    <div className="mx-auto hidden h-full w-full max-w-6xl grid-cols-1 overflow-hidden rounded-3xl border-4 border-black bg-[#f9f9f7] shadow-[10px_10px_0px_0px_#000] md:grid md:grid-rows-[auto_1fr]">
      {/* Copy + step 1 */}
      <div className="grid min-h-0 grid-cols-2 border-black border-b-4">
        <div className="flex flex-col gap-2 p-10">
          <h1 className="font-extrabold font-heading text-4xl text-foreground leading-[1.05] tracking-tight md:text-5xl">
            {t("title")}
          </h1>
          <p className="text-base text-body leading-relaxed lg:text-lg">
            {t("body")}
          </p>
          <Button
            size="cta"
            className="mt-2 w-max"
            onClick={openWaitlist}
            variant="shadow"
          >
            {tc("cta.joinWaitlist")}
          </Button>
        </div>

        <div className="relative flex min-h-0 flex-col gap-2.5 overflow-hidden border-black border-l-4 bg-muted p-6">
          <StepBadge step={1} label={t("step1Label")} note={t("step1Note")} />
          <div className="flex min-h-0 flex-1 items-center gap-3">
            <SourceCard />
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
              {HERO_BRAND_FIELDS.map((field) => (
                <BrandFieldRow key={field.label} field={field} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Step 2 */}
      <div className="relative flex min-h-0 flex-col gap-2.5 overflow-hidden bg-secondary/40 p-4">
        <StepBadge step={2} label={t("step2Label")} tone="primary" />
        <div className="flex min-h-0 flex-1 items-center justify-evenly gap-3">
          {HERO_OUTPUTS.map((output, i) => (
            <OutputCard key={output.platform} output={output} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export { HeroSplitDesktop };
