"use client";

import { AccountSection } from "@account/components/account-section/account-section";
import { useDeleteAccountMutation } from "@account/hooks/use-delete-account";
import { useAccountStore } from "@account/store/account-store";
import { Button } from "@ui/button";
import { useTranslations } from "next-intl";

const DeleteAccountCard = () => {
  const t = useTranslations("account.settings.danger");
  const { confirmingDelete, setConfirmingDelete } = useAccountStore();
  const { mutate: deleteAccount, isPending } = useDeleteAccountMutation();

  return (
    <AccountSection title={t("title")} description={t("description")} danger>
      {confirmingDelete ? (
        <div className="flex flex-col gap-4">
          <p className="font-semibold text-foreground text-sm">
            {t("confirmPrompt")}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              variant="destructive"
              onClick={() => deleteAccount()}
              disabled={isPending}
            >
              {isPending ? t("deleting") : t("confirm")}
            </Button>
            <Button
              size="lg"
              variant="shadow"
              onClick={() => setConfirmingDelete(false)}
              disabled={isPending}
            >
              {t("cancel")}
            </Button>
          </div>
        </div>
      ) : (
        <Button
          size="lg"
          variant="destructive"
          className="self-start"
          onClick={() => setConfirmingDelete(true)}
        >
          {t("deleteButton")}
        </Button>
      )}
    </AccountSection>
  );
};

export { DeleteAccountCard };
