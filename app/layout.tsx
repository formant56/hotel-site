import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

import "./globals.css";

export const metadata: Metadata = {
  title: "May Beach Hotel | Rethymno, Crete",
  description:
    "Stay near the beach in Missiria, Rethymno. Explore May Beach Hotel's rooms, gardens, and pools, and check live availability.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only z-[60] bg-white px-4 py-2 text-[#2c2420] focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="min-h-screen scroll-mt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
