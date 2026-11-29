"use client";

import { ACCOUNT_LINKS, ACCOUNT_NAV } from "@account/account.constants";
import type { AccountSidebarProps, AccountTab } from "@account/account.types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@ui/dropdown-menu";
import { cn } from "@utils/cn";
import {
  BookOpen,
  ChevronDown,
  CreditCard,
  type LucideIcon,
  Mail,
  Receipt,
  Settings,
  Shield,
} from "lucide-react";
import { useTranslations } from "next-intl";

const ICONS: Record<AccountTab, LucideIcon> = {
  settings: Settings,
  subscription: CreditCard,
  invoices: Receipt,
  security: Shield,
  contact: Mail,
  docs: BookOpen,
};

const EXTERNAL: Partial<Record<AccountTab, string>> = ACCOUNT_LINKS;

const itemClass =
  "flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left font-bold font-heading text-sm transition-all";

const AccountSidebar = ({ active, onSelect }: AccountSidebarProps) => {
  const t = useTranslations("account.nav");

  const ActiveIcon = ICONS[active];

  return (
    <>
      {/* Mobile Dropdown */}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className={cn(
              itemClass,
              "account-card w-full justify-between border-foreground p-3 lg:hidden",
            )}
          >
            <span className="flex items-center gap-3">
              <ActiveIcon className="size-4 shrink-0" />
              {t(active)}
            </span>
            <ChevronDown className="size-4 shrink-0" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-[calc(100vw-4rem)]">
          {ACCOUNT_NAV.map((id) => {
            const Icon = ICONS[id];
            const href = EXTERNAL[id];
            const label = t(id);

            if (href) {
              return (
                <DropdownMenuItem key={id} asChild>
                  <a href={href} target="_blank" rel="noreferrer">
                    <Icon />
                    {label}
                  </a>
                </DropdownMenuItem>
              );
            }

            return (
              <DropdownMenuItem
                key={id}
                onSelect={() => onSelect(id)}
                className={cn(active === id && "bg-secondary")}
              >
                <Icon />
                {label}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Desktop: full sidebar nav */}
      <nav className="account-card hidden w-full shrink-0 flex-col gap-2 self-start overflow-hidden p-3 lg:top-24 lg:flex lg:w-64">
        {ACCOUNT_NAV.map((id) => {
          const Icon = ICONS[id];
          const href = EXTERNAL[id];
          const label = t(id);

          if (href) {
            return (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  itemClass,
                  "border-transparent text-foreground hover:border-foreground hover:bg-secondary",
                )}
              >
                <Icon className="size-4 shrink-0" />
                {label}
              </a>
            );
          }

          const isActive = active === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              className={cn(
                itemClass,
                isActive
                  ? "border-foreground bg-primary text-primary-foreground shadow-[3px_3px_0px_0px_#000]"
                  : "border-transparent text-foreground hover:border-foreground hover:bg-secondary",
              )}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </button>
          );
        })}
      </nav>
    </>
  );
};

export { AccountSidebar };
