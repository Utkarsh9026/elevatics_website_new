'use client'

import React from 'react'

const ClientSection = () => {
  // Client logos data
  const clientLogos = [
    { src: '/images/apple.svg', alt: 'Apple', height: 'h-10 sm:h-12 md:h-14' },
    { src: '/images/digiyatra-black.svg', alt: 'DigiYatra', height: 'h-8 sm:h-10 md:h-12' },
    { src: '/images/exon.png', alt: 'Exon', height: 'h-12 sm:h-16 md:h-20' },
    { src: '/images/legum.png', alt: 'Legum', height: 'h-10 sm:h-12 md:h-14' },
    { src: '/images/delhi_metro.png', alt: 'Delhi Metro', height: 'h-10 sm:h-12 md:h-14' },
    { src: '/images/hyderabad_metro.png', alt: 'Hyderabad Metro', height: 'h-10 sm:h-12 md:h-14' },
    { src: '/images/flex.png', alt: 'Flex', height: 'h-10 sm:h-12 md:h-14' },
  ]

  return (
    <section className="py-12 sm:py-16 md:py-40 bg-white  overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Responsive heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 sm:mb-8 md:mb-10 px-4 flex flex-col space-y-5">
            <div>
              <span className="font-normal">We&apos;ve partnered with forward-</span>
            </div>
            <div>
              <span className="font-normal">thinking companies </span>
              <span className="font-normal text-gray-400">across tech,</span>
            </div>
            <div>
              <span className="font-normal text-gray-400">retail, SaaS, and lifestyle.</span>
            </div>
          </h2>

          {/* Auto-scrolling logo container */}
          <div className="w-full mt-8 sm:mt-12 md:mt-16 lg:mt-18">
            <div className="relative">
              {/* Gradient overlays for smooth fade effect */}
              <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-linear-to-r from-white to-transparent z-10 pointer-events-none"></div>
              <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-linear-to-l from-white to-transparent z-10 pointer-events-none"></div>

              {/* Scrolling wrapper */}
              <div className="logo-scroll-wrapper group">
                <div className="logo-scroll-content">
                  {/* First set of logos */}
                  {clientLogos.map((logo, index) => (
                    <div
                      key={`logo-1-${index}`}
                      className="client-logo-wrapper shrink-0 mx-6 sm:mx-8 md:mx-10 lg:mx-12 cursor-pointer"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className={`${logo.height} w-auto object-contain transition-all duration-300 hover:scale-110 filter grayscale hover:grayscale-0`}
                      />
                    </div>
                  ))}
                  {/* Duplicate set of logos for seamless loop */}
                  {clientLogos.map((logo, index) => (
                    <div
                      key={`logo-2-${index}`}
                      className="client-logo-wrapper shrink-0 mx-6 sm:mx-8 md:mx-10 lg:mx-12 cursor-pointer"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className={`${logo.height} w-auto object-contain transition-all duration-300 hover:scale-110 filter grayscale hover:grayscale-0`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS for animation */}
      <style jsx>{`
        .logo-scroll-wrapper {
          overflow: hidden;
          width: 100%;
        }

        .logo-scroll-content {
          display: flex;
          align-items: center;
          animation: scroll-left 30s linear infinite;
          width: fit-content;
        }

        .logo-scroll-wrapper:hover .logo-scroll-content {
          animation-play-state: paused;
        }

        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        /* Responsive adjustments */
        @media (max-width: 640px) {
          .logo-scroll-content {
            animation-duration: 20s;
          }
        }

        @media (min-width: 1024px) {
          .logo-scroll-content {
            animation-duration: 40s;
          }
        }
      `}</style>
    </section>
  )
}

export default ClientSection