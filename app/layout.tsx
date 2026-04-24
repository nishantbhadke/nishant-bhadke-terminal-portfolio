import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nishantbhadke.github.io/nishant-bhadke-terminal-portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nishant Bhadke | Terminal Portfolio",
  description:
    "A command-line portfolio for Nishant Bhadke built as a single interactive terminal with filesystem-style navigation, resume download, and terminal contact prompts.",
  openGraph: {
    title: "Nishant Bhadke | Terminal Portfolio",
    description: "Single-page command-line portfolio for backend engineering work across BFSI systems.",
    url: siteUrl,
    siteName: "Nishant Bhadke Terminal Portfolio",
    locale: "en_IN",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
