import React from 'react'
import ClientPage from './ClientPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "AI Agents & Automation Tools | Lead Generation, Voice AI & Workflow Automation",
  description:
    "Explore Elevatics AI products including AI agents for lead generation, voice intelligence, research, document automation, and enterprise workflow optimization.",
  keywords:
    "AI agents, lead generation AI tool, AI voice assistant, AI automation tools, AI productivity tools, workflow automation tools, AI SaaS products, AI document automation",
  robots: "index, follow",
  alternates: {
    canonical: "https://elevstics-website.vercel.app/products",
  },
  openGraph: {
    title: "AI Agents & Automation Tools | Elevatics AI",
    description: "AI tools for automation, productivity, and enterprise workflows.",
    type: "website",
    url: "https://elevstics-website.vercel.app/products",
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