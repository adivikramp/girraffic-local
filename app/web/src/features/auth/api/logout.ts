import type { MessageResponse } from "@auth/auth.types";
import { apiFetch } from "@lib/api/http";

const logout = async (): Promise<MessageResponse> =>
  apiFetch<MessageResponse>("/auth/logout", {
    method: "POST",
    fallbackError: "Logout failed",
  });

export { logout };
