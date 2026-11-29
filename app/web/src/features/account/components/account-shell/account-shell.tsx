"use client";

import type { AccountTab } from "@account/account.types";
import { AccountSidebar } from "@account/components/account-sidebar/account-sidebar";
import { InvoicesPanel } from "@account/components/invoices-panel/invoices-panel";
import { SecurityPanel } from "@account/components/security-panel/security-panel";
import { SettingsPanel } from "@account/components/settings-panel/settings-panel";
import { SubscriptionPanel } from "@account/components/subscription-panel/subscription-panel";
import { useAccountStore } from "@account/store/account-store";
import { useMe } from "@auth/hooks/use-me";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

const PANELS: Record<
  Exclude<AccountTab, "contact" | "docs">,
  () => React.JSX.Element
> = {
  settings: SettingsPanel,
  subscription: SubscriptionPanel,
  invoices: InvoicesPanel,
  security: SecurityPanel,
};

const AccountShell = () => {
  const router = useRouter();
  const t = useTranslations("account.panels");
  const { data: user, isPending } = useMe();
  const active = useAccountStore((s) => s.activeTab);
  const setActive = useAccountStore((s) => s.setActiveTab);

  useEffect(() => {
    if (!isPending && !user) router.replace("/login");
  }, [isPending, user, router]);

  if (isPending || !user) {
    return (
      <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center">
        <Loader2 className="size-10 animate-spin text-primary" />
      </div>
    );
  }

  const panelKey = (
    active === "contact" || active === "docs" ? "settings" : active
  ) as keyof typeof PANELS;
  const Panel = PANELS[panelKey];

  const borderComps =
    PANELS[panelKey] === SettingsPanel || PANELS[panelKey] === SecurityPanel;

  return (
    <div className="mx-auto flex w-full flex-col gap-8 py-10 lg:flex-row lg:items-start lg:gap-10">
      <AccountSidebar active={active} onSelect={setActive} />

      <div
        className={`flex min-w-0 flex-1 flex-col gap-6 ${borderComps ? "rounded-2xl border-2 border-foreground shadow-[6px_6px_0_0_#000]" : ""} px-6 py-3`}
      >
        <div className="flex flex-col">
          <h1 className="font-bold font-heading text-3xl text-foreground">
            {t(`${panelKey}.title`)}
          </h1>
          <p className="text-body text-sm">{t(`${panelKey}.subtitle`)}</p>
        </div>

        <Panel />
      </div>
    </div>
  );
};

export { AccountShell };
