"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@ui/form";
import { Input } from "@ui/input";
import { Textarea } from "@ui/textarea";
import {
  type SuggestionFormValues,
  suggestionFormSchema,
} from "@waitlist/components/waitlist-form/schema";
import { useSuggestionMutation } from "@waitlist/hooks/use-suggestion";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

const SuggestionForm = () => {
  const t = useTranslations("common.footer");
  const {
    mutate: submitSuggestion,
    isPending,
    isSuccess,
    isError,
  } = useSuggestionMutation();

  const form = useForm<SuggestionFormValues>({
    resolver: zodResolver(suggestionFormSchema),
    defaultValues: { email: "", suggestion: "" },
  });

  const onSubmit = (data: SuggestionFormValues) => {
    submitSuggestion(data, { onSuccess: () => form.reset() });
  };

  return (
    <div className="w-full min-w-xs max-w-2xl rounded-2xl border-2 border-black bg-white p-5 text-left shadow-[6px_6px_0px_0px_#000] sm:p-6 md:min-w-lg">
      <h3 className="font-bold font-heading text-foreground text-lg">
        {t("suggestionTitle")}
      </h3>
      <p className="mt-1 text-body text-sm">{t("suggestionBody")}</p>

      {isSuccess ? (
        <p className="mt-4 font-semibold text-primary text-sm">
          {t("suggestionSuccess")}
        </p>
      ) : (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-4 flex flex-col gap-3"
            noValidate
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      placeholder={t("suggestionEmailPlaceholder")}
                      className="rounded-md border-2 border-black bg-white focus-visible:ring-primary"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="suggestion"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={3}
                      placeholder={t("suggestionPlaceholder")}
                      className="resize-none rounded-md border-2 border-black bg-white focus-visible:ring-primary"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {isError && (
              <p className="font-semibold text-destructive text-sm">
                {t("suggestionError")}
              </p>
            )}

            <Button
              type="submit"
              variant="shadow"
              className="w-full"
              disabled={isPending}
            >
              {isPending ? t("suggestionSending") : t("suggestionSubmit")}
            </Button>
          </form>
        </Form>
      )}

      <p className="mt-4 text-body text-xs">
        {t("contactPrompt")}{" "}
        <a
          href={`mailto:${t("contactEmail")}`}
          className="font-bold text-primary underline-offset-4 hover:underline"
        >
          {t("contactEmail")}
        </a>
      </p>
    </div>
  );
};

export { SuggestionForm };
