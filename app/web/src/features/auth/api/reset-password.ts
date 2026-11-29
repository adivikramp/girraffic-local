import type { MessageResponse } from "@auth/auth.types";
import { apiFetch } from "@lib/api/http";

const resetPassword = async (payload: {
  token: string;
  password: string;
}): Promise<MessageResponse> =>
  apiFetch<MessageResponse>("/auth/reset-password", {
    method: "POST",
    json: payload,
    fallbackError: "Invalid or expired reset link",
  });

export { resetPassword };
