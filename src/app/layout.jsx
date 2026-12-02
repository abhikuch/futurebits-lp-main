import { Montserrat, Poppins } from "next/font/google";

import Analytics from "@/components/analytics/Analytics";
import ConsentBanner from "@/components/analytics/ConsentBanner";
import JsonLd, {
  organizationJsonLd,
  siteNavigationJsonLd,
  websiteJsonLd,
} from "@/components/seo/JsonLd";
import {
  ASSETS,
  DEFAULT_OG_IMAGE,
  COMPANY,
  SOCIAL,
  SITE_URL,
} from "@/config/site";

import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
  preload: false,
});

const DEFAULT_TITLE = "Futurebits | Get your AI pilot into production";
const DEFAULT_DESCRIPTION = `${COMPANY.tagline} Fixed-scope offers, a fixed fee agreed up front, and a team that runs what it ships.`;

export const metadata = {
  title: {
    default: DEFAULT_TITLE,
    template: "%s",
  },
  description:
    DEFAULT_DESCRIPTION,
  keywords: [
    "AI automation",
    "product design and development",
    "trading infrastructure",
    "software development",
    "Futurebits",
    "software development Dubai",
    "AI agency UAE",
  ],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: COMPANY.name,
    title: DEFAULT_TITLE,
    description:
      DEFAULT_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Futurebits",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SOCIAL.twitterHandle,
    creator: SOCIAL.twitterHandle,
    title: DEFAULT_TITLE,
    description:
      DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: ASSETS.favicon,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#060618",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="dns-prefetch" href="https://cal.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="me" href="https://x.com/FuturebitsTech" />
        <link rel="me" href="https://www.linkedin.com/company/futurebitstech/" />
        <link rel="me" href="https://www.behance.net/futurebits" />
        <link rel="me" href="https://dribbble.com/futurebits" />
        {/* Scroll reveals start at opacity 0 and need JS; show them when JS is off. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: "<style>[data-reveal]{opacity:1!important;transform:none!important}</style>",
          }}
        />
      </head>
      <body className="antialiased font-poppins">
        <a className="sr-only-focusable" href="#main-content">
          Skip to content
        </a>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd(), siteNavigationJsonLd()]} />
        {children}
        <ConsentBanner />
        <Analytics />
      </body>
    </html>
  );
}
