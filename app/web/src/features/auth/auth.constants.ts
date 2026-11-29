/*
Login, Reset Password, Set Password schemas
*/
const PASSWORD_MIN = 8;

/*
Auth Shell — footer link targets per section (copy lives in i18n: auth.json)
*/
const AUTH_FOOTER_HREFS = {
  login: "/signup",
  signup: "/login",
  setPassword: "/account",
  forgotPassword: "/login",
  resetPassword: "/forgot-password",
} as const;

export { PASSWORD_MIN, AUTH_FOOTER_HREFS };
