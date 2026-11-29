import type { AccountTab } from "@account/account.types";

/*
Account Sidebar — tab order + labels live in i18n (account.json: nav.*)
*/
const ACCOUNT_NAV: readonly AccountTab[] = [
  "settings",
  "subscription",
  "invoices",
  "security",
  "contact",
  "docs",
];

const ACCOUNT_LINKS = {
  contact: "mailto:support@girraffic.com",
  docs: "https://docs.girraffic.com",
} as const;

/*
Subscription Panel — plan data; copy (name, tagline, cta, features) lives in
i18n (account.json: subscription.plans.*), keyed by id.
*/
const SUBSCRIPTION_PLANS = [
  {
    id: "free",
    price: "$0",
    cadence: "/mo",
    highlighted: false,
    current: true,
  },
  {
    id: "pro",
    price: "$19",
    cadence: "/mo",
    highlighted: true,
    current: false,
  },
  {
    id: "team",
    price: "$49",
    cadence: "/mo",
    highlighted: false,
    current: false,
  },
] as const;

export { ACCOUNT_NAV, ACCOUNT_LINKS, SUBSCRIPTION_PLANS };
