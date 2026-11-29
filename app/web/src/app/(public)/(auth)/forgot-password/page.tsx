import { ForgotPasswordForm } from "@auth/components/forgot-password-form/forgot-password-form";
import type { Metadata } from "next";

const metadata: Metadata = {
  title: "Forgot Password",
  robots: { index: false, follow: false },
};

const ForgotPasswordPage = () => <ForgotPasswordForm />;

export { metadata };
export default ForgotPasswordPage;
