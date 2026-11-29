import type { AuthStore } from "@auth/auth.types";
import { create } from "zustand";

const useAuthStore = create<AuthStore>((set) => ({
  showLoginPassword: false,
  showSetPassword: false,
  showResetPassword: false,
  toggleLoginPassword: () =>
    set((s) => ({ showLoginPassword: !s.showLoginPassword })),
  toggleSetPassword: () =>
    set((s) => ({ showSetPassword: !s.showSetPassword })),
  toggleResetPassword: () =>
    set((s) => ({ showResetPassword: !s.showResetPassword })),
  resetPasswordVisibility: () =>
    set({
      showLoginPassword: false,
      showSetPassword: false,
      showResetPassword: false,
    }),
}));

export { useAuthStore };
