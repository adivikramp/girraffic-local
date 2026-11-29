"use client";

import { useLogoutMutation } from "@auth/hooks/use-logout";
import { useMe } from "@auth/hooks/use-me";
import { useLayoutStore } from "@layout/store/layout-store";
import { Button } from "@ui/button";
import { useWaitlistStore } from "@waitlist/store/waitlist-store";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { NAV_LINKS } from "./constants";

const MobileNav = () => {
  const open = useLayoutStore((s) => s.mobileMenuOpen);
  const close = useLayoutStore((s) => s.closeMobileMenu);
  const { data: user } = useMe();
  const { mutate: logout, isPending: loggingOut } = useLogoutMutation();
  const { openWaitlist } = useWaitlistStore();
  const t = useTranslations("common");

  /*
  Lock background scroll while the overlay is open
  */
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-60 flex flex-col bg-background px-6 md:hidden"
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Top bar */}
          <div className="flex h-16 items-center justify-end">
            <Button
              variant="shadow-alt"
              size="icon"
              onClick={close}
              aria-label={t("nav.closeMenu")}
            >
              <X size={28} />
            </Button>
          </div>

          {/* Links */}
          <nav className="flex flex-1 flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="border-foreground/10 border-b-2 py-5 font-bold font-heading text-4xl text-foreground tracking-tight transition-colors hover:text-primary"
              >
                {t(`nav.links.${link.href}`)}
              </Link>
            ))}
          </nav>

          {/* CTA / auth */}
          <div className="flex flex-col gap-3 pb-10">
            <Button
              onClick={() => {
                openWaitlist();
                close();
              }}
              variant="shadow"
              size="cta"
              className="w-full"
            >
              {t("cta.joinWaitlist")}
            </Button>

            {user ? (
              <>
                <Button
                  asChild
                  variant="shadow-alt"
                  size="cta"
                  className="w-full"
                >
                  <Link href="/account" onClick={close}>
                    My account
                  </Link>
                </Button>
                <Button
                  onClick={() => logout()}
                  disabled={loggingOut}
                  variant="shadow-alt"
                  size="cta"
                  className="w-full"
                >
                  {loggingOut ? "Logging out..." : "Log out"}
                </Button>
              </>
            ) : (
              <>
                <Button
                  asChild
                  variant="shadow-alt"
                  size="cta"
                  className="w-full"
                >
                  <Link href="/signup" onClick={close}>
                    Create account
                  </Link>
                </Button>
                <p className="text-center text-body text-sm">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    onClick={close}
                    className="font-bold text-primary underline-offset-4 hover:underline"
                  >
                    Log in
                  </Link>
                </p>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export { MobileNav };
