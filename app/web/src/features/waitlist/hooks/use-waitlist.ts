import { useMutation } from "@tanstack/react-query";
import { submitWaitlist } from "@waitlist/api/submit-waitlist";

const useWaitlistMutation = () =>
  useMutation({
    mutationFn: submitWaitlist,
  });

export { useWaitlistMutation };
