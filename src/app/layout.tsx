import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://krishihaat-client-blush.vercel.app"),
  applicationName: "KrishiHaat",
  title: {
    default: "KrishiHaat | Farm to Home Harvest Platform",
    template: "%s | KrishiHaat"
  },
  description:
    "Discover fresh harvests, support local farmers, and pre-order quality farm produce directly from the source.",
  keywords: [
    "KrishiHaat",
    "Bangladesh agriculture",
    "farm to home",
    "fresh harvest",
    "farmer marketplace"
  ],
  openGraph: {
    title: "KrishiHaat | Farm to Home Harvest Platform",
    description:
      "Discover fresh harvests and pre-order quality farm produce directly from local farmers.",
    url: "https://krishihaat-client-blush.vercel.app",
    siteName: "KrishiHaat",
    locale: "en_BD",
    type: "website"
  },
  twitter: {
    card: "summary",
    title: "KrishiHaat | Farm to Home Harvest Platform",
    description:
      "Discover fresh harvests and support local farmers in Bangladesh."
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
