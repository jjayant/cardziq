import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CardzIQ — Find Your Best Credit Card for India",
  description:
    "Compare 32+ Indian credit cards by your actual spending. Our simulator shows which card earns you the most cashback, reward points, and miles — with real math, not opinions.",
  keywords: [
    "best credit card India 2025",
    "credit card comparison India",
    "credit card rewards calculator",
    "cashback credit card India",
    "HDFC Infinia review",
    "SBI Cashback credit card",
    "ICICI Amazon Pay card",
    "credit card simulator India",
    "best UPI credit card",
    "Swiggy credit card",
    "lifetime free credit card India",
  ],
  openGraph: {
    title: "CardzIQ — Find Your Best Credit Card",
    description:
      "India's smartest credit card recommendation engine. 32+ cards, personalised to your spending.",
    type: "website",
    locale: "en_IN",
    url: "https://cardziq.vercel.app",
    siteName: "CardzIQ",
  },
  metadataBase: new URL("https://cardziq.vercel.app"),
  alternates: { canonical: "https://cardziq.vercel.app" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
