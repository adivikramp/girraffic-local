"use client";

import { useMe } from "@auth/hooks/use-me";
import { useLayoutStore } from "@layout/store/layout-store";
import { Button } from "@ui/button";
import { useWaitlistStore } from "@waitlist/store/waitlist-store";
import { Menu, X } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { NAV_LINKS } from "./constants";
import { MobileNav } from "./mobile-nav";
import { ProfileMenu } from "./profile-menu";

const Navbar = () => {
  const { mobileMenuOpen, scrolled, toggleMobileMenu, setScrolled } =
    useLayoutStore();
  const { data: user, isPending: authPending } = useMe();
  const { openWaitlist } = useWaitlistStore();
  const t = useTranslations("common");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 20));

  const borderRadius = useTransform(scrollY, [0, 80], ["0px", "2rem"]);
  const navOpacity = useTransform(scrollY, [0, 60], [1, 0]);
  const navPointerEvents = useTransform(scrollY, [0, 60], ["auto", "none"]);

  return (
    <>
      <div className="sticky top-0 z-50 flex justify-center pt-3 sm:px-2 md:px-4 lg:px-6">
        <motion.div
          className="relative w-full"
          initial={false}
          animate={{ maxWidth: scrolled ? "680px" : "4096px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Main header */}
          <motion.header
            style={{ borderRadius }}
            className="relative w-full overflow-hidden border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000]"
          >
            <div className="flex h-16 items-center justify-between px-4">
              <Link href="/" className="flex items-center justify-center gap-2">
                <Image
                  alt="logo"
                  src="/logos/logo_2_no_bg.png"
                  className="object-cover"
                  width={180}
                  height={180}
                  priority
                />
              </Link>

              <div className="flex items-center gap-x-6">
                <motion.nav
                  style={{
                    opacity: navOpacity,
                    pointerEvents: navPointerEvents,
                  }}
                  className="hidden items-center gap-8 md:flex"
                >
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="font-bold text-black text-lg transition-transform duration-300 hover:scale-105"
                    >
                      {t(`nav.links.${link.href}`)}
                    </Link>
                  ))}
                </motion.nav>

                <motion.span
                  style={{ opacity: navOpacity }}
                  className="hidden h-10 w-px bg-foreground/10 md:block"
                />

                <div className="hidden items-center gap-5 md:flex">
                  {authPending ? (
                    <div className="size-10" aria-hidden />
                  ) : user ? (
                    <ProfileMenu user={user} />
                  ) : (
                    <>
                      <Button asChild variant="shadow-alt">
                        <Link href="/login">Login</Link>
                      </Button>
                      <Button asChild variant="shadow-alt">
                        <Link href="/signup">Sign up</Link>
                      </Button>
                      <Button onClick={openWaitlist} variant="shadow">
                        {t("cta.joinWaitlist")}
                      </Button>
                    </>
                  )}
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMobileMenu}
                className="md:hidden"
                aria-label={t("nav.toggleMenu")}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            </div>
          </motion.header>
        </motion.div>
      </div>
      <MobileNav />
    </>
  );
};

export { Navbar };
