import type { MessageResponse } from "@auth/auth.types";
import { apiFetch } from "@lib/api/http";

const deleteAccount = async (): Promise<MessageResponse> =>
  apiFetch<MessageResponse>("/account", {
    method: "DELETE",
    fallbackError: "Could not delete account",
  });

export { deleteAccount };
