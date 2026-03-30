import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "./client-layout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Elevatics AI | AI Agent Platform for Enterprise Automation",
  description:
    "Build and deploy AI agents across your business with Elevatics AI — a unified enterprise AI platform for automation, analytics, workflows, and mobility solutions.",
  keywords:
    "AI agent platform, enterprise AI platform, AI automation tools, AI workflow automation, AI tools for business",
  robots: "index, follow",
  alternates: {
    canonical: "https://yourdomain.com/",
  },
  openGraph: {
    title: "Elevatics AI — AI Agent Platform",
    description: "Unified AI platform for enterprise automation and mobility.",
    type: "website",
    url: "https://yourdomain.com/",
    images: [
      {
        url: "https://yourdomain.com/og-image.jpg",
      },
    ],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}