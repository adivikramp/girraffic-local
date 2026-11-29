"use client";

import { Receipt } from "lucide-react";
import { useTranslations } from "next-intl";

const InvoicesPanel = () => {
  const t = useTranslations("account.invoices");

  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-foreground border-dashed p-12 text-center">
      <span className="flex size-14 items-center justify-center rounded-xl border-2 border-foreground bg-secondary shadow-[3px_3px_0px_0px_#000]">
        <Receipt className="size-6 text-foreground" />
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="font-bold font-heading text-foreground text-lg">
          {t("emptyTitle")}
        </h3>
        <p className="max-w-sm text-body text-sm">{t("emptyBody")}</p>
      </div>
    </div>
  );
};

export { InvoicesPanel };
