import { z } from "zod";

const waitlistFormSchema = z.object({
  name: z.string().min(2, "At least 2 characters"),
  email: z.email("Invalid email address"),
  platforms: z.array(z.string()).min(1, "Select at least one platform"),
  role: z.string().min(1, "Select your role"),
  painPoint: z.string().min(1, "Select your biggest pain point"),
});

type WaitlistFormValues = z.infer<typeof waitlistFormSchema>;

const suggestionFormSchema = z.object({
  email: z.email("Invalid email address"),
  suggestion: z.string().min(5, "Tell us a little more"),
});

type SuggestionFormValues = z.infer<typeof suggestionFormSchema>;

export { waitlistFormSchema, suggestionFormSchema };
export type { WaitlistFormValues, SuggestionFormValues };
