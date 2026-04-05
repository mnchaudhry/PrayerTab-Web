import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { cn } from "@/lib/utils";
import { APP_NAME, COMPANY_NAME, INSTALL_URL, TAGLINE } from "@/lib/site";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://prayertab.opstintechnologies.com"),
  title: {
    default: `${APP_NAME} | Islamic New Tab Extension`,
    template: `%s | ${APP_NAME}`,
  },
  description: TAGLINE,
  keywords: [
    "PrayerTab",
    "Islamic chrome extension",
    "Prayer times",
    "Qibla",
    "Muslim productivity",
  ],
  openGraph: {
    title: `${APP_NAME} | Islamic New Tab Extension`,
    description: TAGLINE,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", figtree.variable, fraunces.variable)}
    >
      <body className="site-body min-h-full">
        <div className="site-bg" aria-hidden="true" />
        <header className="site-header">
          <div className="site-container nav-shell">
            <Link href="/" className="brand-mark" aria-label={`${APP_NAME} home`}>
              <span className="brand-dot" aria-hidden="true" />
              <span className="brand-text">{APP_NAME}</span>
            </Link>

            <nav className="nav-links" aria-label="Primary">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </nav>

            <a className="install-btn" href={INSTALL_URL} target="_blank" rel="noreferrer noopener">
              Install Extension
            </a>
          </div>
        </header>

        <main className="site-main">{children}</main>

        <footer className="site-footer">
          <div className="site-container footer-shell">
            <p>{`© ${new Date().getFullYear()} ${COMPANY_NAME}. All rights reserved.`}</p>
            <div className="footer-links">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
