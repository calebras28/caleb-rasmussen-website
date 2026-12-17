import type { Metadata, Viewport } from "next";
import { DM_Sans, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/layout/theme-provider";
import { siteSettings } from "@/lib/data/site";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteSettings.fullName} | Data, AI & Software Engineer`,
    template: `%s — ${siteSettings.fullName}`,
  },
  description: "Caleb Rasmussen is an Applied Computational Mathematics student at BYU working across data, AI, and software engineering.",
  keywords: [
    siteSettings.fullName,
    "software engineer",
    "full-stack developer",
    "portfolio",
    "web developer",
    "React",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: siteSettings.fullName }],
  creator: siteSettings.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${siteSettings.fullName} — Portfolio`,
    title: `${siteSettings.fullName} | Data, AI & Software Engineer`,
    description: "Caleb Rasmussen is an Applied Computational Mathematics student at BYU working across data, AI, and software engineering.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteSettings.fullName} | Data, AI & Software Engineer`,
    description: "Caleb Rasmussen is an Applied Computational Mathematics student at BYU working across data, AI, and software engineering.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} ${bricolage.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
