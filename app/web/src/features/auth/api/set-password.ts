import type { MessageResponse } from "@auth/auth.types";
import { apiFetch } from "@lib/api/http";

const setPassword = async (password: string): Promise<MessageResponse> =>
  apiFetch<MessageResponse>("/auth/set-password", {
    method: "POST",
    json: { password },
    fallbackError: "Could not set password",
  });

export { setPassword };
