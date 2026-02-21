import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CardzIQ — Find Your Best Credit Card for India",
  description:
    "Tell us how you spend. We run the numbers across 50+ Indian credit cards and show you which card earns you the most — with real math, not opinions.",
  keywords: [
    "credit card India",
    "best credit card",
    "credit card rewards",
    "credit card comparison India",
    "cashback credit card",
    "HDFC credit card",
    "SBI credit card",
    "credit card simulator",
    "card recommendation",
  ],
  openGraph: {
    title: "CardzIQ — Find Your Best Credit Card",
    description:
      "India's smartest credit card recommendation engine. 50+ cards, personalised to your spending.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
