"use client";

import { AccountSection } from "@account/components/account-section/account-section";
import { useForgotPasswordMutation } from "@auth/hooks/use-forgot-password";
import { useMe } from "@auth/hooks/use-me";
import { CheckEmailCard } from "@components/shared/check-email-card/check-email-card";
import { Button } from "@ui/button";
import { useTranslations } from "next-intl";

const ResetPasswordCard = () => {
  const t = useTranslations("account.settings.password");
  const { data: user } = useMe();
  const {
    mutate: sendResetLink,
    isPending,
    isSuccess,
  } = useForgotPasswordMutation();

  return (
    <AccountSection title={t("title")} description={t("description")}>
      {isSuccess ? (
        <CheckEmailCard
          variant="inline"
          message={t.rich("sentMessage", {
            email: user?.email ?? "",
            b: (chunks) => (
              <span className="font-bold text-foreground">{chunks}</span>
            ),
          })}
        />
      ) : (
        <Button
          size="lg"
          variant="shadow"
          className="self-start"
          disabled={isPending || !user}
          onClick={() => user && sendResetLink(user.email)}
        >
          {isPending ? t("sending") : t("send")}
        </Button>
      )}
    </AccountSection>
  );
};

export { ResetPasswordCard };
