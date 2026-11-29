import type { AccountStore } from "@account/account.types";
import { create } from "zustand";

const useAccountStore = create<AccountStore>((set) => ({
  activeTab: "settings",
  setActiveTab: (tab) => set({ activeTab: tab }),
  confirmingDelete: false,
  setConfirmingDelete: (value) => set({ confirmingDelete: value }),
  resetAccountUi: () => set({ confirmingDelete: false }),
}));

export { useAccountStore };
