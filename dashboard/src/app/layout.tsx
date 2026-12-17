import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BrainWeb — LinkedIn & X time and content consumption tracker",
    template: "%s | BrainWeb",
  },
  description: SITE_DESCRIPTION,
  verification: {
    google: "VTb0VqoOWmptFdEi8jRqIIKjB426mAZ-iAKo66vOdtw",
  },
  applicationName: SITE_NAME,
  authors: [{ name: "Urvashi Agrawal", url: "https://urvashi-agrawal.dev" }],
  creator: "Urvashi Agrawal",
  icons: { icon: "/favicon.ico", apple: "/brainweb-logo.png" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0c0f13",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
