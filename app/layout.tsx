import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import StickyReserveButton from "@/components/StickyReserveButton";
import { RESTAURANT } from "@/data/restaurant";
import { getRestaurantJsonLd, getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${RESTAURANT.name} — ${RESTAURANT.tagline} Restaurant`,
    template: `%s | ${RESTAURANT.name}`,
  },
  description:
    "Experience the finest Italian-Mediterranean cuisine in an elegant atmosphere. Reserve your table today — where every meal is a celebration.",
  keywords: ["restaurant", "fine dining", "Italian", "Mediterranean", "reservation", RESTAURANT.name],
  authors: [{ name: `${RESTAURANT.name} Restaurant` }],
  creator: RESTAURANT.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: RESTAURANT.name,
    title: `${RESTAURANT.name} — Fine Dining Restaurant`,
    description: "Experience the finest Italian-Mediterranean cuisine. Reserve your table today.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESTAURANT.name} — Fine Dining Restaurant`,
    description: "Experience the finest Italian-Mediterranean cuisine.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getRestaurantJsonLd()) }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyReserveButton />
        <WhatsAppButton />
      </body>
    </html>
  );
}
