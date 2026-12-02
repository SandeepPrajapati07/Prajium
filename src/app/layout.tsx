import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import { themeInitScript } from "@/config/theme";
import PageOverlays from "@/components/layout/page-overlays";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import BackToTop from "@/components/layout/back-to-top";
import { organizationJsonLd } from "@/lib/seo";
import "./globals.css";

const serif = Fraunces({ variable: "--font-serif", subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"] });
const sans = Inter({ variable: "--font-sans", subsets: ["latin"], weight: ["200", "300", "400", "500", "600"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

const title = `${siteConfig.legalName} — Product, AI & Engineering Studio for Teams Worldwide`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s · ${siteConfig.legalName}` },
  description: siteConfig.description,
  alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } },
  keywords: [...siteConfig.knowsAbout, ...siteConfig.markets.map((m) => `software development company ${m}`)],
  category: "technology",
  applicationName: siteConfig.legalName,
  appleWebApp: { title: "Prajium", statusBarStyle: "default" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.legalName,
    title,
    description: siteConfig.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description: siteConfig.description },
  // Only production (NEXT_PUBLIC_SITE_URL set + VERCEL_ENV=production or no VERCEL_ENV) is indexable.
  robots: process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production" ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#171412" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-time="day"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        {/* Applies the saved theme before paint (light by default) — avoids a flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body>
          before React hydrates; this only silences attribute mismatches on <body> itself. */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div id="top" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationJsonLd() }} />
        <PageOverlays />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
