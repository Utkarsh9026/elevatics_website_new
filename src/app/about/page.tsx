import React from 'react'
import ClientPage from './ClientPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "About Elevatics AI | Enterprise AI Platform Company",
  description:
    "AI platform company building intelligent automation systems for enterprises and mobility.",
  keywords: "AI company, enterprise AI company, AI platform company",
  robots: "index, follow",
  alternates: {
    canonical: "https://yourdomain.com/about",
  },
}

const page = () => {
  return (
    <div><ClientPage/></div>
  )
}

export default page