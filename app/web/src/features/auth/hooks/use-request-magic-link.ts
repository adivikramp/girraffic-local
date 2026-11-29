import { requestMagicLink } from "@auth/api/request-magic-link";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

const useRequestMagicLinkMutation = () =>
  useMutation({
    mutationFn: requestMagicLink,
    onSuccess: () => {
      toast.success("Check your email for a magic link.");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

export { useRequestMagicLinkMutation };
