"use client";

import {
  HERO_BRAND_FIELDS,
  HERO_MOBILE_OUTPUTS,
  LOOP,
  TIMELINE,
} from "@home/home.constants";
import { Button } from "@ui/button";
import { useWaitlistStore } from "@waitlist/store/waitlist-store";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { BrandFieldRow } from "./brand-field-row";
import { OutputCard } from "./output-card";
import { SourceCard } from "./source-card";
import { StepBadge } from "./step-badge";

const HeroSplitMobile = () => {
  const { openWaitlist } = useWaitlistStore();
  const t = useTranslations("home.hero");
  const tc = useTranslations("common");

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border-4 border-black bg-[#f9f9f7] shadow-[6px_6px_0px_0px_#000] md:hidden">
      <div className="flex flex-col gap-2 border-black border-b-4 p-6">
        <h1 className="font-extrabold font-heading text-2xl text-foreground leading-[1.05] tracking-tight">
          {t("title")}
        </h1>
        <p className="text-body text-sm leading-relaxed">{t("body")}</p>
        <Button
          size="cta"
          className="mt-2 w-max"
          onClick={openWaitlist}
          variant="shadow"
        >
          {tc("cta.joinWaitlist")}
        </Button>
      </div>

      <div className="relative h-52 overflow-hidden bg-muted">
        {/* Step 1 */}
        <motion.div
          className="absolute inset-0 flex flex-col gap-2.5 p-5"
          initial={{ opacity: 1 }}
          animate={{ opacity: TIMELINE.step1.opacity }}
          transition={{
            duration: LOOP,
            times: TIMELINE.step1.times,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <StepBadge step={1} label={t("step1Label")} />
          <div className="flex min-h-0 flex-1 items-center gap-3">
            <SourceCard />
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
              {HERO_BRAND_FIELDS.map((field, i) => {
                const keys = TIMELINE.field(i);
                return (
                  <motion.div
                    key={field.label}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: keys.opacity, y: keys.y }}
                    transition={{
                      duration: LOOP,
                      times: keys.times,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeOut",
                    }}
                  >
                    <BrandFieldRow field={field} />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Step 2 */}
        <motion.div
          className="absolute inset-0 flex flex-col gap-2.5 bg-secondary/40 p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: TIMELINE.step2.opacity }}
          transition={{
            duration: LOOP,
            times: TIMELINE.step2.times,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <StepBadge step={2} label={t("step2Label")} tone="primary" />
          <div className="flex min-h-0 flex-1 items-center justify-evenly gap-3">
            {HERO_MOBILE_OUTPUTS.map((output, i) => {
              const keys = TIMELINE.output(i);
              return (
                <motion.div
                  key={output.platform}
                  className="h-full"
                  initial={{ scale: 0.6 }}
                  animate={{ scale: keys.scale }}
                  transition={{
                    duration: LOOP,
                    times: keys.times,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeOut",
                  }}
                >
                  <OutputCard output={output} index={i} />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export { HeroSplitMobile };
