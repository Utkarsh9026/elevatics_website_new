"use client"
import React, { useState, useEffect } from 'react'
import Image from 'next/image'

const HeroPage = () => {
  return (
    <div className="relative h-screen w-full">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/hero-container.png"
          alt="Hero Background"
          fill
          priority
          quality={100}
          className="img-fade-in transition-transform duration-15000 ease-out hover:scale-105"
          style={{
            objectFit: "cover",
            objectPosition: "bottom",
          }}
          onLoad={(e) => e.currentTarget.classList.add('loaded')}
        />   
      </div>
      
      {/*Text Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-10 px-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal mb-9 animate-fade-in">
          Empowering the Future of Work.
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl mt-4 md:mt-5 text-white font-light max-w-4xl mx-auto animate-slide-up delay-300">
          We aren&apos;t just building technology; we are re-architecting how
          businesses operate in the age of intelligence.
        </p>
      </div>
    </div>
  )
}

export default HeroPage