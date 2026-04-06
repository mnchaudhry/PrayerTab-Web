import type { Metadata } from "next";
import { Noto_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { APP_NAME, TAGLINE } from "@/lib/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const notoSerif = Noto_Serif({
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
      className={cn("h-full antialiased", plusJakartaSans.variable, notoSerif.variable)}
    >
      <body className="site-body min-h-full">
        <div className="site-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
