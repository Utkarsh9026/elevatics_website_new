import React from "react";

const HeroSection = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/hero_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="container mx-auto flex flex-col justify-center items-center h-full px-4 sm:px-6 lg:px-8">
        <div className="text-center w-full max-w-sm sm:max-w-lg md:max-w-3xl lg:max-w-5xl px-2 sm:px-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal leading-tight mb-4 sm:mb-6 md:mb-8">
            <span className="block text-white">Automate Workflows and</span>
            <span className="block text-white mt-1 sm:mt-2">Eliminate Repetitive Tasks with</span>
            <span className="block text-white mt-1 sm:mt-2">Elevatics AI</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mt-3 sm:mt-4 md:mt-6 text-white font-light max-w-xs sm:max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto">
            Shaping the future with strategy, design and AI with a unified AI agent platform.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
