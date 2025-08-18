import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Story Generator — Instantly Create Stories with AI",
  description: "From bedtime tales to epic novels, draft your next story in seconds. Free AI story generator with no sign-up required. Perfect for writers, educators, and content creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "AI Story Generator",
              "description": "From bedtime tales to epic novels, draft your next story in seconds. Free AI story generator with no sign-up required. Perfect for writers, educators, and content creators.",
              "url": "https://aistorygenerator.com",
              "applicationCategory": "CreativeApplication",
              "operatingSystem": "Web",
              "offers": [
                {
                  "@type": "Offer",
                  "name": "Free Plan",
                  "price": "0",
                  "priceCurrency": "USD"
                },
                {
                  "@type": "Offer",
                  "name": "Pro Plan",
                  "price": "15",
                  "priceCurrency": "USD",
                  "billingIncrement": "month"
                }
              ],
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "ratingCount": "10000"
              },
              "features": [
                "Smart Outlines",
                "Rich Characters",
                "Multi-Chapter Stories",
                "Easy Exports",
                "Safe for Kids",
                "Lightning Fast"
              ]
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
