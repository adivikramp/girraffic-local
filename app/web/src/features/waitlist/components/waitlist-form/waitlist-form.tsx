"use client";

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
import { useWaitlistMutation } from "@waitlist/hooks/use-waitlist";
import { useWaitlistStore } from "@waitlist/store/waitlist-store";
import { PAIN_POINTS, PLATFORMS, ROLES } from "@waitlist/waitlist.constants";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { ChipGroup } from "./chip-group";
import { type WaitlistFormValues, waitlistFormSchema } from "./schema";
import { WaitlistSuccess } from "./waitlist-success";

const WaitlistModal = () => {
  const { isOpen, closeWaitlist } = useWaitlistStore();
  const {
    mutate: submitWaitlist,
    isPending,
    isSuccess,
    isError,
    reset: resetMutation,
  } = useWaitlistMutation();

  const form = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistFormSchema),
    defaultValues: {
      name: "",
      email: "",
      platforms: [],
      role: "",
      painPoint: "",
    },
  });

  const onSubmit = (data: WaitlistFormValues) => {
    submitWaitlist(data);
  };

  const handleClose = useCallback(() => {
    closeWaitlist();
    setTimeout(() => {
      form.reset();
      resetMutation();
    }, 300);
  }, [closeWaitlist, form, resetMutation]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-100 flex items-center justify-center p-4"
          style={{
            backgroundColor: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(4px)",
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <motion.div
            key="card"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full max-w-lg"
          >
            <div className="relative rounded-3xl border-4 border-black bg-white shadow-[10px_10px_0px_0px_#000]">
              {/* Close button */}
              <div className="-right-3 -top-3 absolute z-10">
                <div className="relative">
                  <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-xl bg-black" />
                  <Button
                    size="icon-lg"
                    variant="outline"
                    onClick={handleClose}
                    aria-label="Close"
                    className="relative rounded-xl border-2 border-black bg-white shadow-none transition-all hover:translate-x-1 hover:translate-y-1 hover:bg-muted active:translate-x-1 active:translate-y-1"
                  >
                    <X size={16} stroke="black" strokeWidth={2.5} />
                  </Button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <WaitlistSuccess key="success" onClose={handleClose} />
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="max-h-[85vh] overflow-y-auto overscroll-contain p-6 sm:p-8"
                  >
                    <div className="mb-6">
                      <h2 className="font-bold font-heading text-2xl text-foreground">
                        Join the waitlist
                      </h2>
                      <p className="mt-1 text-body text-sm">
                        Be first to access Girraffic when we launch.
                      </p>
                    </div>

                    <Form {...form}>
                      <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="flex flex-col gap-5"
                        noValidate
                      >
                        <div className="grid grid-cols-2 gap-3">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="font-semibold text-xs uppercase tracking-wider">
                                  Name
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    placeholder="Alex Rivera"
                                    className="rounded-xl border-2 border-black bg-white focus-visible:ring-primary"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="font-semibold text-xs uppercase tracking-wider">
                                  Email
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    type="email"
                                    placeholder="alex@acme.com"
                                    className="rounded-xl border-2 border-black bg-white focus-visible:ring-primary"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="platforms"
                          render={({ field }) => (
                            <ChipGroup
                              multi
                              label="Platforms you post on"
                              options={PLATFORMS}
                              value={field.value}
                              onChange={field.onChange}
                            />
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="role"
                          render={({ field }) => (
                            <ChipGroup
                              label="I am a..."
                              options={ROLES}
                              value={field.value}
                              onChange={field.onChange}
                            />
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="painPoint"
                          render={({ field }) => (
                            <ChipGroup
                              label="Biggest pain point"
                              options={PAIN_POINTS}
                              value={field.value}
                              onChange={field.onChange}
                            />
                          )}
                        />

                        {isError && (
                          <p className="text-center font-semibold text-destructive text-sm">
                            Something went wrong. Please try again.
                          </p>
                        )}

                        <div className="relative mt-1">
                          <Button
                            type="submit"
                            size="xl"
                            variant="shadow"
                            className="w-full"
                            disabled={isPending}
                          >
                            {isPending ? "Joining..." : "Join Waitlist"}
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export { WaitlistModal };
