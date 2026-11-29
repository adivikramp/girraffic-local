import { verifyMagicLink } from "@auth/api/verify-magic-link";
import { ME_QUERY_KEY } from "@auth/auth.query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const useVerifyMagicLinkMutation = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: verifyMagicLink,
    onSuccess: (user) => {
      queryClient.setQueryData(ME_QUERY_KEY, user);
      toast.success("Signed in!");
      router.push(user.has_password ? "/account" : "/set-password");
    },
  });
};

export { useVerifyMagicLinkMutation };
