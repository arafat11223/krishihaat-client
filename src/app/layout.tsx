import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KrishiHaat | Farm to Home Harvest Platform",
  description:
    "Discover fresh harvests, support local farmers, and pre-order quality farm produce directly from the source.",
  keywords: [
    "KrishiHaat",
    "Bangladesh agriculture",
    "farm to home",
    "fresh harvest",
    "farmer marketplace"
  ]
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
