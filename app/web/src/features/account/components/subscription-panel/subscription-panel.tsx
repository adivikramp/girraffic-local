"use client";

import { SUBSCRIPTION_PLANS } from "@account/account.constants";
import { Button } from "@ui/button";
import { cn } from "@utils/cn";
import { Check, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";

const SubscriptionPanel = () => {
  const t = useTranslations("account.subscription");

  return (
    <div className="grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {SUBSCRIPTION_PLANS.map((plan) => {
        const features = t.raw(`plans.${plan.id}.features`) as string[];

        return (
          <div
            key={plan.id}
            className={cn(
              "account-card relative flex flex-col gap-6 p-6 transition-all sm:p-7",
              plan.highlighted &&
                "border-primary shadow-[8px_8px_0px_0px_#fb923c]",
            )}
          >
            {plan.highlighted && (
              <span className="-top-3 absolute right-6 flex items-center gap-1 rounded-full border-2 border-foreground bg-primary px-3 py-0.5 font-bold text-primary-foreground text-xs shadow-[2px_2px_0px_0px_#000]">
                <Sparkles className="size-3" />
                {t("popularBadge")}
              </span>
            )}

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold font-heading text-foreground text-xl">
                  {t(`plans.${plan.id}.name`)}
                </h3>
                {plan.current && (
                  <span className="rounded-md border-2 border-foreground bg-secondary px-2 py-0.5 font-bold text-secondary-foreground text-xs">
                    {t("currentBadge")}
                  </span>
                )}
              </div>
              <p className="text-body text-sm">
                {t(`plans.${plan.id}.tagline`)}
              </p>
            </div>

            <p className="flex items-baseline gap-1">
              <span className="font-bold font-heading text-4xl text-foreground">
                {plan.price}
              </span>
              <span className="text-body text-sm">{plan.cadence}</span>
            </p>

            <ul className="flex flex-col gap-3 border-foreground/10 border-t-2 pt-5">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-foreground text-sm"
                >
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-secondary">
                    <Check className="size-3 text-secondary-foreground" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              variant={plan.highlighted ? "shadow" : "shadow-alt"}
              size="lg"
              className="mt-auto w-full"
              disabled={plan.current}
            >
              {t(`plans.${plan.id}.cta`)}
            </Button>
          </div>
        );
      })}
    </div>
  );
};

export { SubscriptionPanel };
