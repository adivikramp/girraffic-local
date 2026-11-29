import type { SuggestionFormValues } from "@waitlist/components/waitlist-form/schema";

const submitSuggestion = async (data: SuggestionFormValues): Promise<void> => {
  const res = await fetch("/api/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, type: "suggestion" }),
  });

  if (!res.ok) throw new Error("Submission failed");
};

export { submitSuggestion };
