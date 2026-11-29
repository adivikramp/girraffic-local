import { messages } from "@lib/i18n/messages/en";
import { getRequestConfig } from "next-intl/server";

const requestConfig = getRequestConfig(async () => ({
  locale: "en",
  messages,
}));

export default requestConfig;
