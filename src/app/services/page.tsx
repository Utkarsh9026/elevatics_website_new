import React from 'react'
import ClientPage from './ClientPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "AI Implementation & Automation Services | Elevatics AI",
  description:
    "Enterprise AI services for automation, workflow optimisation, and intelligent systems integration.",
  keywords: "AI implementation services, enterprise AI services, AI consulting, AI automation services",
  robots: "index, follow",
  alternates: {
    canonical: "https://yourdomain.com/services",
  },
}

const page = () => {
  return (
    <div><ClientPage /></div>
  )
}

export default page