import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "./providers";
import portfolio from "./data/portfolio.json";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const { meta, socials, sections } = portfolio;
const seo = meta.seo;
const siteUrl = meta.siteUrl.replace(/\/$/, "");
const hero = sections.find((s) => s.type === "hero")?.data as { name: string; image: string } | undefined;
const education = sections.find((s) => s.type === "education")?.data as { items: { title: string }[] } | undefined;

/** schema.org description of the site owner, so search engines can connect the
 *  name to the role, employer and social profiles. Derived from portfolio.json. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: hero?.name ?? "Aditya Patil",
  url: siteUrl,
  image: hero ? `${siteUrl}${hero.image}` : undefined,
  description: seo.description,
  jobTitle: seo.jobTitle,
  worksFor: seo.worksFor ? { "@type": "Organization", name: seo.worksFor } : undefined,
  alumniOf: education?.items.map((item) => ({ "@type": "CollegeOrUniversity", name: item.title })),
  sameAs: socials.filter((s) => s.icon !== "discord").map((s) => s.href),
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.meta.siteUrl),
  title: { default: seo.title, template: "%s | Aditya Patil" },
  description: seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: seo.title,
    description: "justaditya.com",
    url: "/",
    siteName: "Aditya Patil",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "justaditya.com" }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: "justaditya.com",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} antialiased transition-colors duration-300`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
