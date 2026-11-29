const APP = {
  /*
  Site / SEO
  */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://girraffic.com",
  siteName: "Girraffic",
  siteDescription:
    "Girraffic automates on-brand social media images and cards. Design professional posts for Instagram, LinkedIn, X and more in seconds with templates and AI-driven tools.",
  /*
  Client
  */
  apiBase: process.env.NEXT_PUBLIC_API_URL ?? "",
} as const;

const SERVER = {
  /*
  Reverse-proxy
  */
  proxyTarget: process.env.API_URL ?? "http://127.0.0.1:5000",
  /*
  Google Sheets
  */
  googleSheetsUrl: process.env.GOOGLE_SHEETS_URL,
} as const;

export { APP, SERVER };
