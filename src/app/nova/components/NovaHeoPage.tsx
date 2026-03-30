import React from 'react'

const NovaHeoPage = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative">
      {/* Background Gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 20% 40%, rgba(255,182,193,0.5), transparent 40%), radial-gradient(circle at 70% 40%, rgba(147,112,219,0.4), transparent 50%), radial-gradient(circle at 50% 80%, rgba(173,216,230,0.4), transparent 50%)",
          filter: "blur(60px)",
        }}
      ></div>
      {/* Content Container */}
      <div className="flex flex-col items-center justify-center text-center max-w-3xl px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-15">
        {/* NOVA Heading */}
        {/* <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[150px] font-semibold mb-6 sm:mb-10 md:mb-16" style={{
          background: "linear-gradient(121deg, #FE0576 24%, #EA12B6 40%, #38CBFF 60%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>Nova</h1> */}

        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[120px] font-semibold mb-6 sm:mb-10 md:mb-23 mt-15">NOVA</h1>


        {/* Purple Tagline */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium mb-6 sm:mb-7 md:mb-9 px-2" style={{
          background: "linear-gradient(90deg, #FD72F4 0%, #891FEC 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>
          Transform Your Vehicle<br />
          into a Smart Experience.
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-base mb-8 sm:mb-10 md:mb-12 max-w-xl font-normal px-2">
          Unlock new revenue streams, enhance customer loyalty, and
          prioritize driver safety with our custom voice AI assistant built for
          OEMs.
        </p>

        {/* CTA Button */}
        <button
          className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-3 rounded-xl sm:rounded-2xl text-gray-700 cursor-pointer font-semibold text-base sm:text-lg backdrop-blur-md border border-white/30 hover:border-white/50 transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.2) 100%)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.6)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)"
          }}
        >
          Request a Demo
        </button>
      </div>
    </div>
  )
}

export default NovaHeoPage