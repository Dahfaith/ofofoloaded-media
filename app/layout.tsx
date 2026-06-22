import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollToTop from "@/components/ui/ScrollToTop";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OfofoLoaded Media Inc. | Premium Music Promotion & Distribution Agency",
  description: "Elevate your music career with OfofoLoaded Media. Organic Spotify & Apple Music playlist pitching, global music distribution, PR campaigns, and digital marketing.",
  metadataBase: new URL("https://ofofoloaded.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "OfofoLoaded Media Inc. | Premium Music Promotion & Distribution",
    description: "Elevate your music career with OfofoLoaded Media. Organic Spotify & Apple Music playlist pitching, global music distribution, PR campaigns, and digital marketing.",
    url: "https://ofofoloaded.com",
    siteName: "OfofoLoaded Media Inc.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OfofoLoaded Media Inc.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OfofoLoaded Media Inc. | Premium Music Promotion & Distribution",
    description: "Elevate your music career with OfofoLoaded Media. Organic Spotify & Apple Music playlist pitching, global music distribution, PR campaigns, and digital marketing.",
    images: ["/og-image.jpg"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary selection:text-white relative">
        <CustomCursor />
        <Navbar />
        <main className="flex-grow pt-24">{children}</main>
        <Footer />
        <WhatsAppButton />
        <ScrollToTop />
      </body>
    </html>
  );
}
