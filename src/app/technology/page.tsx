import React from 'react'
import ClientPage from './ClientPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Enterprise AI Platform & Automation Technology | Elevatics",
  description:
    "AI technology for enterprise automation, analytics, and mobility systems.",
  keywords: "enterprise AI platform, AI workflow automation, automotive AI, AI infrastructure",
  robots: "index, follow",
  alternates: {
    canonical: "https://yourdomain.com/technology",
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