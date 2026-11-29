import { SignupForm } from "@auth/components/signup-form/signup-form";
import type { Metadata } from "next";

const metadata: Metadata = {
  title: "Create Account",
  description:
    "Create a free Girraffic account and start generating on-brand social media images in minutes - no design skills required.",
  alternates: { canonical: "/signup" },
};

const SignupPage = () => <SignupForm />;

export { metadata };
export default SignupPage;
