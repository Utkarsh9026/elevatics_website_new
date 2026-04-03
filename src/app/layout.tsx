import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "./client-layout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Elevatics AI | Enterprise AI Automation Platform for Workflows, Agents & Intelligence",
  description:
    "Automate workflows, eliminate manual tasks, and build intelligent systems with Elevatics AI — a unified enterprise AI platform for automation, analytics, AI agents, and business operations.",
  keywords:
    "AI automation platform, enterprise AI platform, AI workflow automation, AI agents for business, business automation tools, intelligent automation platform, process automation AI, AI SaaS platform, digital transformation AI, automation tools for enterprises",
  robots: "index, follow",
  alternates: {
    canonical: "https://elevstics-website.vercel.app/",
  },
  openGraph: {
    title: "Elevatics AI | Enterprise AI Automation Platform",
    description: "Unified AI platform for workflow automation, AI agents, and intelligent systems.",
    type: "website",
    url: "https://elevstics-website.vercel.app/",
    images: [
      {
        url: "https://elevstics-website.vercel.app/og-image.jpg",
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