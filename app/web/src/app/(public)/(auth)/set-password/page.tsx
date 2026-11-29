import { SetPasswordForm } from "@auth/components/set-password-form/set-password-form";
import type { Metadata } from "next";

const metadata: Metadata = {
  title: "Set Password",
  robots: { index: false, follow: false },
};

const SetPasswordPage = () => <SetPasswordForm />;

export { metadata };
export default SetPasswordPage;
