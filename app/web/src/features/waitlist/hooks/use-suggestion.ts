import { useMutation } from "@tanstack/react-query";
import { submitSuggestion } from "@waitlist/api/submit-suggestion";

const useSuggestionMutation = () =>
  useMutation({
    mutationFn: submitSuggestion,
  });

export { useSuggestionMutation };
