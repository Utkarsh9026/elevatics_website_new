import Image from "next/image";
import React from "react";
import "@/src/landing/animations.css";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-container.png"
          alt="Hero Background"
          fill
          priority
          quality={100}
          className="object-cover img-fade-in"
        />
      </div>

      {/* Content */}
      <div className="flex h-full w-full items-center justify-center px-6">
        <div className="max-w-5xl text-center text-white">
          
          {/* Heading */}
          <h1 className="font-light leading-tight animate-fade-in">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal animate-slide-up">
              The Art of Execution
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mt-4 md:mt-7 text-white font-light max-w-4xl mx-auto animate-slide-up delay-300">
            Beyond the Idea. Into the Extraordinary.
          </p>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
