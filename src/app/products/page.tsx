import React from 'react'
import ClientPage from './ClientPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "AI Agent Platform & Business AI Apps | Elevatics AI",
  description:
    "AI agent platform with business AI apps for automation, reporting, analytics, and productivity.",
  keywords: "AI agent platform, AI apps for business, AI productivity tools",
  robots: "index, follow",
  alternates: {
    canonical: "https://yourdomain.com/product",
  },
}

const page = () => {
  return (
    <div><ClientPage /></div>
  )
}

export default page