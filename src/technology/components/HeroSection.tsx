import Image from "next/image";
import React from "react";
import "../../landing/animations.css";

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
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex h-full w-full items-center justify-center px-6">
        <div className="max-w-5xl text-center text-white">
          
          {/* Heading */}
          <h1 className="font-light leading-tight">
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-[56px] reveal-up">
              The Elevatics AI Integrated Stack
            </span>

            <span className="block mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold reveal-up delay-200">
              Full-Stack Sovereignty
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-lg sm:text-xl md:text-2xl font-medium reveal-up delay-300">
            From Silicon to Software. Engineered for Performance.
          </p>

          {/* Description */}
          <p className="mt-8 mx-auto max-w-3xl text-base sm:text-lg leading-relaxed opacity-90 reveal-up delay-400">
            We don&apos;t believe in black boxes. Elevatics AI provides a transparent,
            full-stack architecture that bridges the gap between raw hardware
            potential and intuitive application deployment.
          </p>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
