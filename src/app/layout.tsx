import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Playfair_Display, Inter } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08080B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: `${SITE.brandName} — Fine Nature & Visual Storytelling Photography`,
  description:
    "Discover the beauty beyond the frame. Original nature, macro, bird, wildlife, landscape, and creative fine-art photography by Art of Capturing Nature.",
  keywords: [
    "Art of Capturing Nature",
    "nature photography",
    "macro photography",
    "bird photography",
    "wildlife photography",
    "landscape photography",
    "creative photography",
    "fine art photography portfolio",
  ],
  openGraph: {
    title: `${SITE.brandName} — Photography Portfolio`,
    description: SITE.tagline,
    type: "website",
    siteName: SITE.brandName,
    images: [
      {
        url: "/images/birds/misty-forest-crested-bird.jpg",
        width: 1672,
        height: 941,
        alt: "Quiet Perch in the Mist — Art of Capturing Nature",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.brandName,
    description: SITE.tagline,
    images: ["/images/birds/misty-forest-crested-bird.jpg"],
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
      className={`${cormorant.variable} ${playfair.variable} ${inter.variable}`}
    >
      <body className="bg-midnight text-ivory antialiased selection:bg-gold/30 selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
