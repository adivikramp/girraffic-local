import { ExploreSection } from "@home/components/sections/explore/explore";
import { HeroSection } from "@home/components/sections/hero/hero";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { HowItWorksSection } from "@/features/home/components/sections/how-it-works/how-it-works";
import { UseCasesSection } from "@/features/home/components/sections/use-cases/use-cases";

const metadata: Metadata = {
  description:
    "Automate your content creation with powerful templates and AI-driven tools. Design professional social media images and cards for every platform in seconds.",
  alternates: { canonical: "/" },
};

const HomePage = () => {
  const t = useTranslations("home");

  return (
    <div className="flex flex-col items-center gap-y-12 bg-white sm:gap-y-16">
      {/* Hero Section */}
      <section className="full-bleed relative mt-2 3xl:h-[calc(100vh-8rem)] h-[calc(100vh-8rem)] overflow-hidden sm:mt-4 md:h-screen">
        <HeroSection />
      </section>

      {/* Use Cases Section */}
      <section className="flex w-full flex-col gap-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="font-extrabold font-heading text-2xl text-foreground leading-tight sm:text-3xl lg:text-4xl">
            {t("useCases.heading")}
          </h2>
          <p className="max-w-md text-body text-sm leading-relaxed sm:text-base">
            {t("useCases.body")}
          </p>
        </div>
        <UseCasesSection />
      </section>

      {/* How It Works Section */}
      <section className="grid gap-8 rounded-2xl bg-secondary/30 p-6 lg:my-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12 lg:p-20">
        <div className="flex flex-col gap-2">
          <span className="w-max rounded-2xl border border-black bg-primary px-4 py-1 font-bold text-[9px] text-white uppercase shadow-[3px_3px_0px_0px_#000] lg:text-sm">
            How it works
          </span>
          <h2 className="font-extrabold font-heading text-2xl text-foreground leading-tight sm:text-3xl lg:text-4xl">
            {t("howItWorks.heading")}
          </h2>
          <p className="max-w-md text-body text-sm leading-relaxed sm:text-base">
            {t("howItWorks.body")}
          </p>
        </div>
        <HowItWorksSection />
      </section>

      {/* Explore Section */}
      <section className="flex w-full flex-col gap-y-6">
        <h2 className="font-extrabold font-heading text-2xl text-foreground leading-tight sm:text-3xl lg:text-4xl">
          {t("explore.heading")}
        </h2>
        <ExploreSection />
      </section>
    </div>
  );
};

export { metadata };
export default HomePage;
