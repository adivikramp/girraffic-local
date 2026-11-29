import type { WaitlistStore } from "@waitlist/waitlist.types";
import { create } from "zustand";

const useWaitlistStore = create<WaitlistStore>((set) => ({
  isOpen: false,
  openWaitlist: () => set({ isOpen: true }),
  closeWaitlist: () => set({ isOpen: false }),
}));

export { useWaitlistStore };
