"use client";

import { AUTH_FOOTER_HREFS } from "@auth/auth.constants";
import { AuthShell } from "@auth/components/auth-shell/auth-shell";
import { useForgotPasswordMutation } from "@auth/hooks/use-forgot-password";
import { CheckEmailCard } from "@components/shared/check-email-card/check-email-card";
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
import { Input } from "@ui/input";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import {
  type ForgotPasswordFormValues,
  forgotPasswordFormSchema,
} from "./schema";

const ForgotPasswordForm = () => {
  const t = useTranslations("auth");
  const {
    mutate: forgotPassword,
    isPending,
    isSuccess,
  } = useForgotPasswordMutation();

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordFormSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (values: ForgotPasswordFormValues) => {
    forgotPassword(values.email);
  };

  if (isSuccess) {
    return (
      <AuthShell
        section="forgotPassword"
        footerHref={AUTH_FOOTER_HREFS.forgotPassword}
        titleOverride={t("forgotPassword.checkEmailTitle")}
      >
        <CheckEmailCard
          message={t.rich("forgotPassword.checkEmailMessage", {
            email: form.getValues("email"),
            b: (chunks) => (
              <span className="font-bold text-foreground">{chunks}</span>
            ),
          })}
        />
      </AuthShell>
    );
  }

  return (
    <AuthShell
      section="forgotPassword"
      footerHref={AUTH_FOOTER_HREFS.forgotPassword}
    >
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
          noValidate
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel variant="caps">{t("shared.emailLabel")}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    variant="outline"
                    placeholder={t("shared.emailPlaceholder")}
                    className="focus-visible:ring-primary"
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
              ? t("forgotPassword.submitting")
              : t("forgotPassword.submit")}
          </Button>
        </form>
      </Form>
    </AuthShell>
  );
};

export { ForgotPasswordForm };
