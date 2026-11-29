"use client";

import { AUTH_FOOTER_HREFS } from "@auth/auth.constants";
import { AuthShell } from "@auth/components/auth-shell/auth-shell";
import { PasswordInput } from "@auth/components/password-input/password-input";
import { useResetPasswordMutation } from "@auth/hooks/use-reset-password";
import { useAuthStore } from "@auth/store/auth-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@ui/form";
import { ShieldX } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import {
  type ResetPasswordFormValues,
  resetPasswordFormSchema,
} from "./schema";

const ResetPasswordForm = () => {
  const t = useTranslations("auth");
  const params = useSearchParams();
  const token = params.get("token");
  const { showResetPassword, toggleResetPassword } = useAuthStore();
  const { mutate: resetPassword, isPending } = useResetPasswordMutation();

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: { password: "" },
  });

  const onSubmit = (values: ResetPasswordFormValues) => {
    if (!token) return;
    resetPassword({ token, password: values.password });
  };

  if (!token) {
    return (
      <AuthShell
        section="resetPassword"
        footerHref={AUTH_FOOTER_HREFS.resetPassword}
        titleOverride={t("resetPassword.invalidTitle")}
      >
        <div className="flex flex-col items-center gap-4 py-2 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl border-2 border-black bg-destructive shadow-[3px_3px_0px_0px_#000]">
            <ShieldX size={26} stroke="white" strokeWidth={2.5} />
          </span>
          <p className="text-body text-sm">
            {t("resetPassword.invalidMessage")}
          </p>
          <Button asChild size="lg" variant="shadow">
            <Link href="/forgot-password">{t("shared.requestNewLink")}</Link>
          </Button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      section="resetPassword"
      footerHref={AUTH_FOOTER_HREFS.resetPassword}
    >
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
          noValidate
        >
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel variant="caps">
                  {t("shared.newPasswordLabel")}
                </FormLabel>
                <FormControl>
                  <PasswordInput
                    {...field}
                    placeholder={t("shared.passwordPlaceholder")}
                    show={showResetPassword}
                    onToggle={toggleResetPassword}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            size="xl"
            variant="shadow"
            className="mt-1 w-full"
            disabled={isPending}
          >
            {isPending
              ? t("resetPassword.submitting")
              : t("resetPassword.submit")}
          </Button>
        </form>
      </Form>
    </AuthShell>
  );
};

export { ResetPasswordForm };
