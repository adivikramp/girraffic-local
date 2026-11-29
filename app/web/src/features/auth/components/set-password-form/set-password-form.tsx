"use client";

import { AUTH_FOOTER_HREFS } from "@auth/auth.constants";
import { AuthShell } from "@auth/components/auth-shell/auth-shell";
import { PasswordInput } from "@auth/components/password-input/password-input";
import { useMe } from "@auth/hooks/use-me";
import { useSetPasswordMutation } from "@auth/hooks/use-set-password";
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
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { type SetPasswordFormValues, setPasswordFormSchema } from "./schema";

const SetPasswordForm = () => {
  const t = useTranslations("auth");
  const router = useRouter();
  const { data: user, isPending: isLoadingUser } = useMe();
  const { showSetPassword, toggleSetPassword } = useAuthStore();
  const { mutate: setPassword, isPending } = useSetPasswordMutation();

  const form = useForm<SetPasswordFormValues>({
    resolver: zodResolver(setPasswordFormSchema),
    defaultValues: { password: "" },
  });

  useEffect(() => {
    if (!isLoadingUser && !user) router.replace("/login");
  }, [isLoadingUser, user, router]);

  const onSubmit = (values: SetPasswordFormValues) => {
    setPassword(values.password);
  };

  if (isLoadingUser || !user) return null;

  return (
    <AuthShell section="setPassword" footerHref={AUTH_FOOTER_HREFS.setPassword}>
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
                  {t("shared.passwordLabel")}
                </FormLabel>
                <FormControl>
                  <PasswordInput
                    {...field}
                    placeholder={t("shared.passwordPlaceholder")}
                    show={showSetPassword}
                    onToggle={toggleSetPassword}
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
            {isPending ? t("setPassword.submitting") : t("setPassword.submit")}
          </Button>
        </form>
      </Form>
    </AuthShell>
  );
};

export { SetPasswordForm };
