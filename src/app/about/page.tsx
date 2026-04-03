import React from 'react'
import ClientPage from './ClientPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "About Elevatics AI | Enterprise AI Automation & Intelligent Systems",
  description:
    "Learn how Elevatics AI builds intelligent automation systems and AI agents to transform business workflows, improve efficiency, and enable real-time decision-making.",
  keywords:
    "AI automation company, enterprise AI company, AI solutions provider, AI development company, AI consulting services, intelligent automation company, workflow automation experts",
  robots: "index, follow",
  alternates: {
    canonical: "https://elevstics-website.vercel.app/about",
  },
  openGraph: {
    title: "About Elevatics AI",
    description: "Enterprise AI automation company building intelligent systems.",
    type: "website",
    url: "https://elevstics-website.vercel.app/about",
    images: [
      {
        url: "https://elevstics-website.vercel.app/og-image.jpg",
      },
    ],
  },
}

const page = () => {
  return (
    <div><ClientPage/></div>
  )
}

export default page