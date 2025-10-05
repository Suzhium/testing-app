import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./icons.scss";
import ScrollToTop from "@/components/scroll-to-top";
import WidgetMailChimp from "@/components/widget-mail-chimp";
import { Inter } from "next/font/google";
import PageComponent from "./component";
import Providers from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Asia's leading fertility, menopause & family health platform | Zora Health",
    template: "%s | Zora Health",
  },
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  description: "Asia's leading fertility, menopause & family health platform | Zora Health",
  icons: {
    icon: "/favicon.ico",
    apple: `${process.env.SSR_URL}/images/Zora-Health-Sq-Orange-300x300.png`,
  },
  publisher: "Zora Health",
  authors: [
    {
      name: "Zora Health",
      url: process.env.SSR_URL,
    },
  ],
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Asia's leading fertility, menopause & family health platform | Zora Health",
    description:
      "Zora Health makes fertility treatments accessible by simplifying the process, offering expert support, transparent pricing and flexible payment plans in collaboration with our global network of trusted fertility clinics.",
    url: process.env.SSR_URL,
    siteName: "Zora Health",
    images: [
      {
        url: `${process.env.SSR_URL}/images/og.png`,
        width: 800,
        height: 670,
        alt: "Zora Health",
        type: "image/png",
      },
    ],
  },
  keywords: [
    "fertility",
    "menopause",
    "family health",
    "fertility treatments",
    "fertility clinics",
    "fertility support",
    "fertility pricing",
    "fertility payment plans",
    "trusted fertility clinics",
  ],
  alternates: {
    canonical: process.env.SSR_URL,
  },
  metadataBase: new URL(process.env.SSR_URL ?? ""),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  // Also supported by less commonly used
  // interactiveWidget: 'resizes-visual',
};

export const widgetId = "mcjs"; // Prop for the WidgetMailChimp

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <ScrollToTop />
        <WidgetMailChimp widgetId={widgetId} />
        <Providers>
          {children}

          <PageComponent />
        </Providers>
      </body>
    </html>
  );
}
