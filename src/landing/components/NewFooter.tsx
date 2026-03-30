import { Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const Footer = () => {
  return (
    <footer className="bg-black text-white pb-0 pt-12 relative">
      <div className="absolute left-1/2 transform -translate-x-1/2 -top-6">
      </div>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-4">
            <div className="mb-4">
              <Image 
                src="/images/elevactics_logo.png" 
                alt="Elevatics Logo" 
                width={110} 
                height={40}
                className="mb-10 invert brightness-0 filter"
              />
              <div className="text-[#FFFFFF] font-light text-sm">
                Building intelligent solutions that transform<br />
                how businesses execute their vision. Over 50<br />
                AI Agents ready to supercharge your<br />
                operations.
              </div>
            </div>
          </div>

          {/* Email and Social Icons - Right Side */}
          <div className="col-span-1 md:col-span-4 md:col-start-9 md:text-right">
            <div className="flex items-center md:justify-end mt-7 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:info@elevatics.com" className="text-white hover:text-gray-300 transition-colors">
                info@elevatics.com
              </a>
            </div>
            <div className="flex space-x-7 mt-9 md:justify-end">
              <Link href="#" aria-label="LinkedIn">
                <Linkedin size={14} fill="currentColor" className="text-white hover:text-gray-400 transition-colors" />
              </Link>
              <Link href="#" aria-label="Instagram">
                <Instagram size={14} className="text-white hover:text-gray-400 transition-colors" />
              </Link>
              <Link href="#" aria-label="Twitter">
                <Twitter size={14} fill="currentColor" className="text-white hover:text-gray-400 transition-colors" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Copyright */}
      <div className="bg-[#141414] mt-7 w-full py-4 mb-0">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-sm font-normal"> copyright 2026 &copy; Elevatics AI. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer