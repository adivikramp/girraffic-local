import type { ReactNode } from "react";

/*
Account Section
*/
interface AccountSectionProps {
  title: string;
  description: string;
  danger?: boolean;
  children: ReactNode;
}

/*
Account Shell
*/
type AccountTab =
  | "settings"
  | "subscription"
  | "invoices"
  | "security"
  | "contact"
  | "docs";

/*
Account Sidebar
*/
interface AccountSidebarProps {
  active: AccountTab;
  onSelect: (tab: AccountTab) => void;
}

/*
Account Store
*/
interface AccountStore {
  activeTab: AccountTab;
  setActiveTab: (tab: AccountTab) => void;
  confirmingDelete: boolean;
  setConfirmingDelete: (value: boolean) => void;
  resetAccountUi: () => void;
}

export type {
  AccountSectionProps,
  AccountTab,
  AccountSidebarProps,
  AccountStore,
};
