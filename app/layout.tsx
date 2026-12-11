import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ContactShortcuts } from "@/components/layout/contact-shortcuts";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageFade } from "@/components/layout/page-fade";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hotel - A Promise of Well-Being",
  description: "Experience luxury, tranquility, and exceptional hospitality in our exclusive retreat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <ContactShortcuts />
        <main className="min-h-screen pt-20">{children}</main>
        <Footer />
        <PageFade />
      </body>
    </html>
  );
}
