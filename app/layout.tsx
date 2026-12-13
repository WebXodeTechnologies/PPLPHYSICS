import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { SITE_CONFIG } from "@/config/site";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingBackToTop } from "@/components/layout/FloatingBackToTop";
import { JsonLd } from "@/components/common/JsonLd";
import {
  getFounderSchema,
  getOrganizationSchema,
  getWebSiteSchema,
} from "@/lib/seo/structured-data";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "PPL Physics | NEET & JEE Physics Coaching",
    template: "%s | PPL Physics",
  },
  description: SITE_CONFIG.defaultDescription,
  applicationName: SITE_CONFIG.name,
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  appleWebApp: {
    title: SITE_CONFIG.legalBrandName,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-navy selection:bg-gold-soft selection:text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy"
        >
          Skip to main content
        </a>

        <JsonLd
          data={[
            getOrganizationSchema(),
            getFounderSchema(),
            getWebSiteSchema(),
          ]}
        />

        <MotionConfig reducedMotion="user">
          <LenisProvider>
            <Header />

            <main id="main-content" className="flex-1">
              {children}
            </main>

            <Footer />
            <FloatingBackToTop />
          </LenisProvider>

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#061E46",
                color: "#FFFFFF",
                border: "1px solid #D99A18",
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: 500,
              },
              success: {
                iconTheme: {
                  primary: "#D99A18",
                  secondary: "#061E46",
                },
              },
            }}
          />
        </MotionConfig>
      </body>
    </html>
  );
}
