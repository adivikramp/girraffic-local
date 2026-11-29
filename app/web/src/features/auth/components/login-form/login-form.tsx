"use client";

import { AUTH_FOOTER_HREFS } from "@auth/auth.constants";
import { AuthShell } from "@auth/components/auth-shell/auth-shell";
import { PasswordInput } from "@auth/components/password-input/password-input";
import { useLoginMutation } from "@auth/hooks/use-login";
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
import { Input } from "@ui/input";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { type LoginFormValues, loginFormSchema } from "./schema";

const LoginForm = () => {
  const t = useTranslations("auth");
  const { showLoginPassword, toggleLoginPassword } = useAuthStore();
  const { mutate: login, isPending } = useLoginMutation();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    login(data);
  };

  return (
    <AuthShell section="login" footerHref={AUTH_FOOTER_HREFS.login}>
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

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel variant="caps">
                  {t("shared.passwordLabel")}
                </FormLabel>
                <FormControl>
                  <PasswordInput
                    {...field}
                    placeholder={t("shared.passwordPlaceholder")}
                    show={showLoginPassword}
                    onToggle={toggleLoginPassword}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Link
            href="/forgot-password"
            className="-mt-2 self-end font-semibold text-primary text-sm underline-offset-4 hover:underline"
          >
            {t("shared.forgotPasswordLink")}
          </Link>

          <Button
            type="submit"
            size="xl"
            variant="shadow"
            className="mt-1 w-full"
            disabled={isPending}
          >
            {isPending ? t("login.submitting") : t("login.submit")}
          </Button>
        </form>
      </Form>
    </AuthShell>
  );
};

export { LoginForm };
