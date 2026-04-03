import React from 'react'
import ClientPage from './ClientPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "AI Technology Platform | Edge AI, Voice AI & Data Intelligence Systems",
  description:
    "Discover Elevatics AI technology including edge AI, voice intelligence, machine learning, and scalable AI infrastructure built for enterprise automation.",
  keywords:
    "AI technology platform, edge AI solutions, voice AI technology, machine learning platform, AI infrastructure, data intelligence platform",
  robots: "index, follow",
  alternates: {
    canonical: "https://elevstics-website.vercel.app/technology",
  },
  openGraph: {
    title: "AI Technology Platform | Elevatics AI",
    description: "Advanced AI technology for enterprise automation and intelligence.",
    type: "website",
    url: "https://elevstics-website.vercel.app/technology",
    images: [
      {
        url: "https://elevstics-website.vercel.app/og-image.jpg",
      },
    ],
  },
}

const page = () => {
  return (
    <div>
      <ClientPage />
    </div>
  )
}

export default page