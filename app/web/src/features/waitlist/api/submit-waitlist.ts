import type { WaitlistFormValues } from "@waitlist/components/waitlist-form/schema";

const submitWaitlist = async (data: WaitlistFormValues): Promise<void> => {
  const res = await fetch("/api/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, type: "waitlist" }),
  });

  if (!res.ok) throw new Error("Submission failed");
};

export { submitWaitlist };
