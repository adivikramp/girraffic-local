import type { MessageResponse } from "@auth/auth.types";
import { apiFetch } from "@lib/api/http";

const forgotPassword = async (email: string): Promise<MessageResponse> =>
  apiFetch<MessageResponse>("/auth/forgot-password", {
    method: "POST",
    json: { email },
    fallbackError: "Could not send reset link",
  });

export { forgotPassword };
