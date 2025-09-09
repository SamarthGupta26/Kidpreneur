import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./globals.css";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "Kidpreneur - Student Startup Ideas Platform",
  description: "A platform where students can submit and showcase their creative startup ideas, inspiring others to innovate and solve problems.",
  keywords: ["student startups", "entrepreneurship", "ideas", "innovation", "kidpreneur"],
  authors: [{ name: "Kidpreneur Team" }],
  openGraph: {
    title: "Kidpreneur - Student Startup Ideas Platform",
    description: "Showcase your startup ideas and get inspired by fellow students",
    type: "website",
  },
  metadataBase: new URL("https://kidpreneur-platform.vercel.app"),
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body antialiased min-h-screen bg-background overflow-x-hidden">
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
