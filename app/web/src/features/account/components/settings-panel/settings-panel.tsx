"use client";

import { DeleteAccountCard } from "@account/components/delete-account-card/delete-account-card";
import { ProfileForm } from "@account/components/profile-form/profile-form";
import { useMe } from "@auth/hooks/use-me";
import { useTranslations } from "next-intl";

const SettingsPanel = () => {
  const t = useTranslations("account.settings");
  const { data: user } = useMe();
  const initial = (user?.name ?? user?.email ?? "?").charAt(0).toUpperCase();

  return (
    <div className="flex flex-col gap-6">
      {/* User info box */}
      <div className="flex items-center gap-4">
        <span className="flex size-16 shrink-0 items-center justify-center rounded-xl border-2 border-foreground bg-primary font-bold font-heading text-3xl text-primary-foreground shadow-[3px_3px_0px_0px_#000]">
          {initial}
        </span>
        <div className="min-w-0">
          <h2 className="truncate font-bold font-heading text-2xl text-foreground">
            {user?.name ?? t("accountFallback")}
          </h2>
          <p className="truncate text-body text-sm">{user?.email ?? "—"}</p>
        </div>
      </div>

      <ProfileForm />
      <DeleteAccountCard />
    </div>
  );
};

export { SettingsPanel };
