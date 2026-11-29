import { create } from "zustand";

interface LayoutStore {
  mobileMenuOpen: boolean;
  scrolled: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  setScrolled: (v: boolean) => void;
}

const useLayoutStore = create<LayoutStore>((set) => ({
  mobileMenuOpen: false,
  scrolled: false,
  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  setScrolled: (v) => set({ scrolled: v }),
}));

export { useLayoutStore };
