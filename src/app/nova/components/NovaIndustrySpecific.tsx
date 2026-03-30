"use client"
import React, { useState } from 'react'
import Image from 'next/image'

type SectionType = 'automotive' | 'ecommerce' | 'media';

const NovaIndustrySpecific = () => {
  const [activeSection, setActiveSection] = useState<SectionType>('media')

  // Images for each section
  const sectionImages: Record<SectionType, string> = {
    automotive: '/images/automative.png',
    ecommerce: '/images/ecommerce_img.png',
    media: '/images/nova_media.png'
  }

  // Background colors for each section
  const sectionBgColors: Record<SectionType, string> = {
    automotive: 'bg-[#FFFFFF]',
    ecommerce: 'bg-[#FFFFFF]',
    media: 'bg-[#FFFFFF]'
  }

  return (
    <div className="py-12 sm:py-14 md:py-16 lg:py-18 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <div className="text-center mb-16 sm:mb-20 md:mb-25">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal mb-3 sm:mb-4">
          Industry-Specific Solutions
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-20">
        <div className="w-full lg:w-1/2 h-[400px] sm:h-[500px] md:h-[600px]">
          <div className={`rounded-4xl overflow-hidden ${sectionBgColors[activeSection]} h-full transition-colors duration-500`}>
            <Image
              src={sectionImages[activeSection]}
              alt="Nova Dashboard"
              width={500}
              height={400}
              className={`
    w-full h-full object-cover rounded transition-opacity duration-500
    ${activeSection === 'media' ? 'object-[right_50%]' : 'object-center'}
  `}
            />

          </div>
        </div>

        <div className="w-full lg:w-1/2 h-auto lg:h-[600px] flex flex-col gap-8 sm:gap-12 md:gap-16 lg:gap-33">
          <div
            className={`cursor-pointer transition-opacity duration-300 ${activeSection === 'automotive' ? 'opacity-100' : 'opacity-50 hover:opacity-80'}`}
            onClick={() => setActiveSection('automotive')}
          >
            <h3 className={`text-lg sm:text-xl mb-2 ${activeSection === 'automotive' ? 'font-semibold' : 'font-normal'}`}>Automotive Industry</h3>
            <p className="text-sm sm:text-base text-gray-400 font-normal">
              Drive safely with hands-free control over navigation, maintenance alerts, and customer support.
              Nova keeps you connected without distraction while managing your car&apos;s needs seamlessly.
            </p>
          </div>

          <div
            className={`cursor-pointer transition-opacity duration-300 ${activeSection === 'ecommerce' ? 'opacity-100' : 'opacity-50 hover:opacity-80'}`}
            onClick={() => setActiveSection('ecommerce')}
          >
            <h3 className={`text-lg sm:text-xl mb-2 ${activeSection === 'ecommerce' ? 'font-semibold' : 'font-normal'}`}>E-Commerce & Retail</h3>
            <p className="text-sm sm:text-base text-gray-400 font-normal">
              Shop smarter with voice-powered search, personalized recommendations, and easy order
              management. Nova enhances your shopping journey, making it faster, simpler, and more intuitive.
            </p>
          </div>

          <div
            className={`cursor-pointer transition-opacity duration-300 ${activeSection === 'media' ? 'opacity-100' : 'opacity-50 hover:opacity-80'}`}
            onClick={() => setActiveSection('media')}
          >
            <h3 className={`text-lg sm:text-xl mb-2 ${activeSection === 'media' ? 'font-semibold' : 'font-normal'}`}>Media & Entertainment</h3>
            <p className="text-sm sm:text-base text-gray-400 font-normal">
              Enjoy handpicked news, podcasts, and stories tailored to your preferences. Nova
              brings entertainment to life with effortless, voice-controlled discovery and playback.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NovaIndustrySpecific