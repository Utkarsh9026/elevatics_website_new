import React from 'react'

const NovaCarTop = () => {
  return (
    <div className='w-full mt-16 sm:mt-24 md:mt-32 h-full relative'>
      <div className="relative w-full">
        {/* <div className="absolute top-0 left-0 right-0 h-64 z-10" style={{ background: 'linear-gradient(180deg, #FFFFFF 64.83%, rgba(255, 255, 255, 0) 100%)' }}></div> */}
        <video
          src="/videos/nova_video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center pt-10 sm:pt-16 md:pt-24">
          <h1 className='text-white text-4xl sm:text-5xl md:text-6xl font-medium text-center z-10 mb-7 tracking-tight'>
            Meet Nova
          </h1>
          <p className='text-white text-lg sm:text-xl md:text-3xl font-normal text-center max-w-4xl px-4 sm:px-6 z-10 leading-relaxed'>
            A new class of assistant sharper, faster, and unmistakably more <br className="hidden sm:block" />
            intelligent than the rest.
          </p>
        </div>
      </div>
    </div>
  )
}

export default NovaCarTop