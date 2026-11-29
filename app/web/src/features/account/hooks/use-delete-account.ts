import { deleteAccount } from "@account/api/delete-account";
import { ME_QUERY_KEY } from "@auth/auth.query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const useDeleteAccountMutation = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAccount,
    onSuccess: () => {
      queryClient.setQueryData(ME_QUERY_KEY, null);
      toast.success("Account deleted.");
      router.push("/login");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export { useDeleteAccountMutation };
