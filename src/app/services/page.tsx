import React from 'react'
import ClientPage from './ClientPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "AI Automation Services | Workflow Automation, AI Consulting & Enterprise Solutions",
  description:
    "Elevatics AI offers AI automation services including workflow automation, AI consulting, system integration, and enterprise AI deployment for business efficiency.",
  keywords:
    "AI automation services, AI consulting services, enterprise automation solutions, workflow automation services, AI integration services, business process automation",
  robots: "index, follow",
  alternates: {
    canonical: "https://elevstics-website.vercel.app/services",
  },
  openGraph: {
    title: "AI Automation Services | Elevatics AI",
    description: "Enterprise AI services for workflow automation and system integration.",
    type: "website",
    url: "https://elevstics-website.vercel.app/services",
    images: [
      {
        url: "https://elevstics-website.vercel.app/og-image.jpg",
      },
    ],
  },
}

const page = () => {
  return (
    <div><ClientPage /></div>
  )
}

export default page