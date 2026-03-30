"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ContactPopup from '@/src/contactForm/page'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="z-50 w-full pt-4">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div>
          <Link href="/">
            <Image 
              src="/images/elevactics_logo.png" 
              alt="Elevatics Logo" 
              width={90}
              height={35}
              className="invert brightness-0 filter sm:w-[100px] sm:h-[38px] md:w-[110px] md:h-[40px]"
            />
          </Link>
        </div>
        
        {/* Desktop Navigation - Hidden on mobile */}
        <nav className="hidden md:flex space-x-4 lg:space-x-8">
          <Link href="/" className="text-white hover:text-gray-200 transition-colors font-normal text-base lg:text-lg">
            Home
          </Link>
          <Link href="/about" className="text-white hover:text-gray-200 transition-colors font-normal text-base lg:text-lg">
            About
          </Link>
          <Link href="/products" className="text-white hover:text-gray-200 transition-colors font-normal text-base lg:text-lg">
            Products
          </Link>
          <Link href="/services" className="text-white hover:text-gray-200 transition-colors font-normal text-base lg:text-lg">
            Services
          </Link>
          <Link href="/technology" className="text-white hover:text-gray-200 transition-colors font-normal text-base lg:text-lg">
            Technology
          </Link>
          <Link href="/categories" className="text-white hover:text-gray-200 transition-colors font-normal text-base lg:text-lg">
            Case Studies
          </Link>
        </nav>
        
        {/* Desktop Get a Demo Button - Hidden on mobile */}
        <div className="hidden md:block">
          <ContactPopup triggerClassName="bg-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-normal text-base lg:text-lg hover:bg-gray-100 transition-colors text-black" triggerLabel="Get a Demo" />
        </div>
        
        {/* Mobile Menu Button - Visible only on mobile */}
        <div className="md:hidden">
          <button 
            className="text-white focus:outline-none" 
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Slides down when open */}
      <div 
        className={`md:hidden bg-black/95 overflow-hidden transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-96 py-4' : 'max-h-0'}`}
      >
        <div className="container mx-auto px-4">
          <nav className="flex flex-col space-y-4">
            <Link 
              href="/" 
              className="text-white hover:text-gray-200 transition-colors font-normal text-lg py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className="text-white hover:text-gray-200 transition-colors font-normal text-lg py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              href="/products" 
              className="text-white hover:text-gray-200 transition-colors font-normal text-lg py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Products
            </Link>
            <Link 
              href="/services" 
              className="text-white hover:text-gray-200 transition-colors font-normal text-lg py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              href="/technology" 
              className="text-white hover:text-gray-200 transition-colors font-normal text-lg py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Technology
            </Link>
            <Link 
              href="/categories" 
              className="text-white hover:text-gray-200 transition-colors font-normal text-lg py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Case Studies
            </Link>
            <div className="pt-2 pb-4">
              <ContactPopup triggerClassName="inline-block bg-white px-4 py-2 rounded-full font-normal text-lg hover:bg-gray-100 transition-colors text-black" triggerLabel="Get a Demo" />
            </div>
          </nav>
        </div>
      </div>
    </div>
  )
}

export default Header