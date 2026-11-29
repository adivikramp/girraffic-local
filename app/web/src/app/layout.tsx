import type { Metadata } from "next";
import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import "./globals.css";
import { Providers } from "@components/providers";
import { Footer } from "@layout/footer/footer";
import { Navbar } from "@layout/navbar/navbar";
import { cn } from "@utils/cn";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@utils/site";
import { WaitlistModal } from "@waitlist/components/waitlist-form/waitlist-form";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - Automated Social Media Image Generation`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "social media image generator",
    "automated image generation",
    "social media templates",
    "AI content creation",
    "Instagram templates",
    "LinkedIn banners",
    "Open Graph images",
    "social cards",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: `${SITE_NAME} - Automated Social Media Image Generation`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/logos/logo_2_no_bg.png",
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} - Automated Social Media Image Generation`,
    description: SITE_DESCRIPTION,
    images: ["/logos/logo_2_no_bg.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: { icon: "/favicon.ico" },
};

const RootLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={cn("h-full antialiased", hanken.variable, bricolage.variable)}
      suppressHydrationWarning
    >
      <body className="flex min-h-full w-full flex-col bg-white px-8 py-2 font-sans sm:px-16 md:px-24 lg:px-32">
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WaitlistModal />
          </Providers>
        </NextIntlClientProvider>
        {/* 100% privacy-first analytics */}
        <Script
          src="https://scripts.simpleanalyticscdn.com/latest.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
};

export { metadata };
export default RootLayout;
