import { AccountShell } from "@account/components/account-shell/account-shell";
import type { Metadata } from "next";

const metadata: Metadata = {
  title: "Account",
  robots: { index: false, follow: false },
};

const AccountPage = () => <AccountShell />;

export { metadata };
export default AccountPage;
