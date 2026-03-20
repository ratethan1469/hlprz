import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import "./globals.css";
import { AntdProvider } from "@/components/AntdProvider";
import { Header } from "@/components/Header";
import { HeaderFallback } from "@/components/HeaderFallback";
import { Footer } from "@/components/Footer";
import { NavBar } from "@/components/NavBar";
import { AosInit } from "@/components/AosInit";

export const metadata: Metadata = {
  title: "HLPRZ — Special Needs Planning for Families",
  description:
    "Free, AI-powered special needs planning for families. Build a personalized lifetime plan covering benefits, legal protections, financial strategies, and your loved one's future.",
  keywords: [
    "special needs planning",
    "disability",
    "autism",
    "Down syndrome",
    "ABLE account",
    "special needs trust",
    "SSI",
    "Medicaid",
    "letter of intent",
    "guardianship",
    "future planning",
  ],
  openGraph: {
    title: "HLPRZ — Special Needs Planning for Families",
    description:
      "What happens to your loved one when you can't be there? Build a free, personalized plan covering benefits, legal protections, and your family's future.",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#257a4d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-brand-50 text-gray-900 antialiased">
        <AntdRegistry>
          <AntdProvider>
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <Suspense fallback={<HeaderFallback />}>
              <Header />
            </Suspense>
            <AosInit />
            <main id="main-content" className="min-h-[60vh] pb-20 md:pb-0">
              {children}
            </main>
            <Footer />
            <Suspense fallback={null}>
              <NavBar />
            </Suspense>
          </AntdProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
