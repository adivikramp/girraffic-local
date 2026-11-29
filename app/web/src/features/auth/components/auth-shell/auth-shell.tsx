import type { AuthShellProps } from "@auth/auth.types";
import { Check } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

const AuthShell = ({
  section,
  footerHref,
  titleOverride,
  children,
}: AuthShellProps) => {
  const t = useTranslations(`auth.${section}`);
  const highlights = t.raw("highlights") as string[];
  const title = titleOverride ?? t("title");

  return (
    <div className="-mb-2 -mx-6 sm:-mx-16 lg:-mx-24 relative mt-4 flex min-h-[calc(100vh-8rem)] items-center justify-center overflow-hidden border-2 border-foreground bg-secondary px-6 py-10 shadow-[6px_6px_0px_0px_#000] sm:mt-6 sm:px-10 sm:py-12 lg:px-16">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.06)_1.5px,transparent_1.5px)] bg-size-[22px_22px]" />
      <div className="-top-20 -left-20 sm:-top-24 sm:-left-24 absolute size-52 rounded-full border-4 border-black/10 bg-primary/20 sm:size-72" />
      <div className="-bottom-24 -right-20 sm:-bottom-32 sm:-right-24 absolute size-64 rounded-full border-4 border-black/10 bg-white/30 sm:size-96" />

      <div className="relative z-10 grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Brand content only */}
        <div className="flex flex-col gap-7 lg:flex">
          <span className="gallery-badge">{t("badge")}</span>
          <h2 className="font-bold font-heading text-3xl text-secondary-foreground leading-[1.1] md:text-4xl lg:text-5xl">
            {t("tagline")}
          </h2>
          <ul className="flex flex-col gap-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-lg border-2 border-black bg-primary shadow-[2px_2px_0px_0px_#000] lg:size-7">
                  <Check size="75%" stroke="white" strokeWidth={3} />
                </span>
                <span className="font-semibold text-secondary-foreground">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form card */}
        <div className="mx-auto w-full max-w-md lg:mx-0">
          <div className="rounded-3xl border-4 border-black bg-white p-8 shadow-[10px_10px_0px_0px_#000] sm:p-10">
            <div className="mb-6">
              <h1 className="font-bold font-heading text-3xl text-foreground">
                {title}
              </h1>
              <p className="mt-1 text-body text-sm">{t("subtitle")}</p>
            </div>

            {children}

            <p className="mt-6 text-center text-body text-sm">
              {t("footerPrompt")}{" "}
              <Link
                href={footerHref}
                className="font-bold text-primary underline-offset-4 hover:underline"
              >
                {t("footerLinkLabel")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export { AuthShell };
