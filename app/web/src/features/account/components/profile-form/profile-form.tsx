"use client";

import { AccountSection } from "@account/components/account-section/account-section";
import { useUpdateProfileMutation } from "@account/hooks/use-update-profile";
import { useMe } from "@auth/hooks/use-me";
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
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { type ProfileFormValues, profileFormSchema } from "./schema";

const ProfileForm = () => {
  const t = useTranslations("account.settings.profile");
  const { data: user } = useMe();
  const { mutate: updateProfile, isPending } = useUpdateProfileMutation();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: { name: "" },
  });

  const { reset } = form;
  useEffect(() => {
    if (user) reset({ name: user.name ?? "" });
  }, [user, reset]);

  const onSubmit = (values: ProfileFormValues) => {
    updateProfile(values.name);
  };

  return (
    <AccountSection title={t("title")} description={t("description")}>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
          noValidate
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="w-full max-w-lg">
                <FormLabel variant="caps">{t("nameLabel")}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    variant="outline"
                    placeholder={t("namePlaceholder")}
                    className="focus-visible:ring-primary"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            size="lg"
            variant="shadow"
            className="self-start"
            disabled={isPending}
          >
            {isPending ? t("saving") : t("save")}
          </Button>
        </form>
      </Form>
    </AccountSection>
  );
};

export { ProfileForm };
