"use client";

import { AUTH_FOOTER_HREFS } from "@auth/auth.constants";
import { AuthShell } from "@auth/components/auth-shell/auth-shell";
import { useRequestMagicLinkMutation } from "@auth/hooks/use-request-magic-link";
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
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { type SignupFormValues, signupFormSchema } from "./schema";

const isDev = process.env.NODE_ENV !== "production";

const SignupForm = () => {
  const t = useTranslations("auth");
  const {
    mutate: requestMagicLink,
    isPending,
    isSuccess,
    data,
  } = useRequestMagicLinkMutation();

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupFormSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (values: SignupFormValues) => {
    requestMagicLink(values.email);
  };

  if (isSuccess) {
    return (
      <AuthShell
        section="signup"
        footerHref={AUTH_FOOTER_HREFS.signup}
        titleOverride={t("signup.checkEmailTitle")}
      >
        <CheckEmailCard
          message={t.rich("signup.checkEmailMessage", {
            email: form.getValues("email"),
            b: (chunks) => (
              <span className="font-bold text-foreground">{chunks}</span>
            ),
          })}
        >
          {isDev && data?.token && (
            <Link
              href={`/verify?token=${encodeURIComponent(data.token)}`}
              className="font-bold text-primary text-sm underline underline-offset-4"
            >
              {t("signup.devOpenLink")}
            </Link>
          )}
        </CheckEmailCard>
      </AuthShell>
    );
  }

  return (
    <AuthShell section="signup" footerHref={AUTH_FOOTER_HREFS.signup}>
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
            {isPending ? t("signup.submitting") : t("signup.submit")}
          </Button>
        </form>
      </Form>
    </AuthShell>
  );
};

export { SignupForm };
