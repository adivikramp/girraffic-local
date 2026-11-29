"use client";

import { Button } from "@ui/button";
import { SuggestionForm } from "@waitlist/components/suggestion-form/suggestion-form";
import { useWaitlistStore } from "@waitlist/store/waitlist-store";
import { useTranslations } from "next-intl";

const Footer = () => {
  const { openWaitlist } = useWaitlistStore();
  const t = useTranslations("common");

  return (
    <footer className="footer-shell">
      <div className="mt-6 flex flex-col justify-evenly gap-6 sm:mt-10 md:mt-12 lg:flex-row">
        {/* Left */}
        <div className="flex max-w-xl flex-col items-center gap-6 text-center md:items-start md:text-left">
          <div className="flex flex-col gap-3 sm:gap-4">
            <h1 className="font-bold font-heading text-3xl text-primary-foreground sm:text-5xl lg:text-6xl">
              {t("footer.heading")}
            </h1>
            <p className="font-bold text-input text-lg sm:text-xl md:text-2xl">
              {t("footer.subheading")}
            </p>
          </div>
          <Button size="cta" variant="shadow-alt" onClick={openWaitlist}>
            {t("cta.joinWaitlist")}
          </Button>
        </div>

        {/* Right */}
        <div className="flex justify-center md:justify-start">
          <SuggestionForm />
        </div>
      </div>

      <div className="mt-10 pt-6 text-center sm:mt-12 sm:pt-8">
        <p className="text-primary-foreground text-sm sm:text-base">
          {t("footer.copyright")}
        </p>
      </div>
    </footer>
  );
};

export { Footer };
