"use client";

import { useVerifyMagicLinkMutation } from "@auth/hooks/use-verify-magic-link";
import { Button } from "@ui/button";
import { Loader2, ShieldX } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

const VerifyCard = () => {
  const t = useTranslations("auth");
  const params = useSearchParams();
  const token = params.get("token");
  const { mutate: verify, isError, isPending } = useVerifyMagicLinkMutation();
  const attempted = useRef(false);

  useEffect(() => {
    if (token && !attempted.current) {
      attempted.current = true;
      verify(token);
    }
  }, [token, verify]);

  const failed = !token || isError;

  return (
    <div className="mx-auto flex min-h-[calc(100vh-12rem)] max-w-md flex-col items-center justify-center gap-5 text-center">
      {!failed ? (
        <>
          <Loader2 className="size-10 animate-spin text-primary" />
          <p className="font-semibold text-foreground">
            {isPending ? t("verify.signingIn") : t("verify.verifying")}
          </p>
        </>
      ) : (
        <>
          <span className="flex size-14 items-center justify-center rounded-2xl border-2 border-black bg-destructive shadow-[3px_3px_0px_0px_#000]">
            <ShieldX size={26} stroke="white" strokeWidth={2.5} />
          </span>
          <p className="font-semibold text-foreground">
            {t("verify.invalidMessage")}
          </p>
          <Button asChild size="lg" variant="shadow">
            <Link href="/signup">{t("shared.requestNewLink")}</Link>
          </Button>
        </>
      )}
    </div>
  );
};

export { VerifyCard };
