import type * as React from "react";

/*
Auth Shell
*/
type AuthSection =
  | "login"
  | "signup"
  | "setPassword"
  | "forgotPassword"
  | "resetPassword";

interface AuthShellProps {
  section: AuthSection;
  footerHref: string;
  titleOverride?: string;
  children: React.ReactNode;
}

/*
Password Input
*/
type PasswordInputProps = Omit<
  React.ComponentProps<"input">,
  "type" | "size"
> & {
  show: boolean;
  onToggle: () => void;
};

/*
Auth Store
*/
interface AuthStore {
  showLoginPassword: boolean;
  showSetPassword: boolean;
  showResetPassword: boolean;
  toggleLoginPassword: () => void;
  toggleSetPassword: () => void;
  toggleResetPassword: () => void;
  resetPasswordVisibility: () => void;
}

/*
auth/api/*, account/api/*
*/
interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  has_password: boolean;
}

interface AuthUserResponse {
  user: AuthUser;
}

interface MagicLinkResponse {
  message: string;
  token?: string;
}

interface MessageResponse {
  message: string;
}

export type {
  AuthSection,
  AuthShellProps,
  PasswordInputProps,
  AuthStore,
  AuthUser,
  AuthUserResponse,
  MagicLinkResponse,
  MessageResponse,
};
