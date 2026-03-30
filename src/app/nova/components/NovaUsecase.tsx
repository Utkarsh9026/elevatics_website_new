"use client"
import React, { useState, useEffect } from 'react'
import Image from 'next/image'

const NovaUsecase = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 5; // Total number of use cases
  const slideInterval = 5000; // 5 seconds

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, slideInterval);

    return () => clearInterval(interval);
  }, []);

  // Array of slide data
  const slides = [
    {
      id: 0,
      title: "Hands-Free,",
      subtitle: "Communication",
      description: "Stay connected safely while driving with Nova's hands-free communication system. Make calls, send messages, and control your media without taking your hands off the wheel or eyes off the road.",
      image: "/images/usecase2.png",
      alt: "Hands-Free Communication",
      hasGradientOverlay: true,
      customGradient: null,
      hasGlassyCard: true,
      position: 'top-left'
    },
    {
      id: 1,
      title: "Intelligent Search,",
      subtitle: "Redefined",
      description: "Nova doesn't just listen, it understands. Effortlessly discover product reviews, local shops, and new places with search that grasps your intent not just keywords.",
      image: "/images/usecase1.png",
      objectPosition: "object-right",
      customClass: "scale-100 origin-right",
      alt: "Intelligent Search",
      hasGradientOverlay: true,
      customGradient: 'linear-gradient(90deg, rgba(0,0,0,0) 0%, #111111 60%)',
      isDark: true,
      position: 'top-right'
    },
    {
      id: 2,
      title: "Smart Vehicle,",
      subtitle: "Assistant",
      description: "Nova goes beyond basic support, helping you troubleshoot issues, manage maintenance, and access customer service, keeping your vehicle in top shape.",
      image: "/images/usecase3.png",
      alt: "Smart Vehicle Assistant",
      hasGradientOverlay: true,
      customGradient: 'linear-gradient(270deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.66) 57.12%)',
      isDark: true,
      position: 'top-left'
    },
    {
      id: 3,
      title: "Seamless E-,",
      subtitle: "Commerce",
      description: "Shop with Nova's smart recommendations and voice-powered ease, turning browsing into a personalized, intuitive experience.",
      image: "/images/usecase4.png",
      alt: "Seamless E-Commerce",
      // hasGradientOverlay: true,
      customGradient: null,
      position: 'bottom-left',
      isDark: true,
    },
    {
      id: 4,
      title: "Roadway,",
      subtitle: "Safety First",
      description: "Designed with driver safety at the core, Nova manages your digital world while you keep your eyes on the road, offering peace of mind and convenience unlike any generic assistant.",
      image: "/images/usecase5.png",
      alt: "Roadway Safety First", hasGradientOverlay: true,
      customGradient: 'linear-gradient(270deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.66) 57.12%)',
      scaleX: true,
      position: 'top-left',
      isDark: true,
    }
  ];

  return (
    <div className="w-full py-16 sm:py-24 md:py-32 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-12 sm:mb-16 md:mb-19">What can Nova do for you?</h2>
      <div className="relative max-w-[1248px] mx-auto h-[400px] sm:h-[500px] md:h-[600px] lg:h-[748px] overflow-hidden">
        {/* Carousel container */}
        <div
          className="flex transition-transform duration-1000 ease-in-out h-full"
          style={{ width: `${totalSlides * 100}%`, transform: `translateX(-${currentSlide * (100 / totalSlides)}%)` }}
        >
          {/* Map through slides */}
          {slides.map((slide) => (
            <div key={slide.id} className="rounded-2xl overflow-hidden relative h-full" style={{ width: `${100 / totalSlides}%` }}>
              <div className="absolute inset-0">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  width={1248}
                  height={748}
                  className={`w-full h-full object-cover ${slide.objectPosition || 'object-left'} ${slide.scaleX ? 'scale-x-[-1]' : ''} ${slide.customClass || ''}`}
                />
                {slide.hasGradientOverlay && (
                  <div
                    className={`absolute inset-0 ${slide.position === 'right' ? 'w-full' : 'w-full'} opacity-80`}
                    style={{ background: slide.customGradient || 'linear-gradient(270deg, rgba(245, 245, 245, 0) 0%, #F5F5F5 70.34%)' }}
                  ></div>
                )}
              </div>
              <div
                className={`relative z-10 p-4 sm:p-6 md:p-8 h-full flex flex-col ${slide.position === 'top-left' || slide.position === 'top-right'
                  ? 'justify-start pt-6 sm:pt-8 md:pt-12'
                  : slide.position === 'bottom-left'
                    ? 'justify-end pb-12 sm:pb-16 md:pb-20'
                    : 'justify-center'
                  } max-w-full sm:max-w-md md:max-w-lg ${(slide.position === 'right' || slide.position === 'top-right')
                    ? 'ml-auto text-left items-start pr-4 sm:pr-8 md:pr-16'
                    : 'text-black'
                  }`}
                style={slide.customGradient && !slide.hasGradientOverlay ? { background: slide.customGradient } : {}}
              >
                <h3 className={`text-xl sm:text-2xl md:text-2xl font-medium mb-3 sm:mb-4 md:mb-5 ${slide.isDark ? 'text-white' : 'text-black'}`}>{slide.title} {slide.subtitle}</h3>
                <p className={`text-sm sm:text-base md:text-md leading-relaxed ${slide.isDark ? 'text-gray-300' : 'text-gray-700'}`}>{slide.description}</p>
              </div>

              {/* Glassy Card (only for slides with hasGlassyCard) */}
              {slide.hasGlassyCard && (
                <div className="absolute right-2 sm:right-4 md:right-7 top-1/2 sm:top-80 transform -translate-y-1/2 z-2 bg-opacity-20 backdrop-filter backdrop-blur-lg rounded-xl shadow-lg w-[70%] sm:w-[400px] md:w-[500px] h-[70px] sm:h-[300px] md:h-[350px]">
                  {/* Question Input - Positioned on the right */}
                  <div className="flex justify-end m-2 sm:m-3">
                    <div className="bg-white rounded-lg p-2 sm:p-3 shadow-sm flex items-center max-w-[250px] sm:max-w-[300px]">
                      <p className="text-xs sm:text-sm text-gray-800">Please check my calendar for 31st December at 8:00pm </p>
                      <div className="ml-auto">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-100 flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Answer with Map - Starting from left */}
                  <div className="mx-2 sm:mx-3 mb-2 sm:mb-3">
                    <div className="flex justify-start mb-2">
                      <div className="bg-white rounded-lg p-2 sm:p-3 shadow-sm max-w-[280px] sm:max-w-[350px]">
                        <p className="text-xs sm:text-sm text-gray-800">Looking up your calendar for 31st December 2025</p>
                      </div>
                    </div>

                    {/* Map Image */}
                    <div className="bg-white rounded-lg overflow-hidden shadow-sm p-2 sm:p-3" style={{ width: '100%', maxWidth: '330px', height: "auto" }}>
                      <p className="text-xs sm:text-sm text-gray-800 pb-2 sm:pb-3">you have nothing scheduled yet for the date!</p>
                      <Image
                        src="/images/calender.png"
                        alt="Route Map"
                        width={350}
                        height={100}
                        priority
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        {/* Carousel indicators */}
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-0 right-0 flex justify-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? 'bg-white w-4' : 'bg-white/50'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default NovaUsecase