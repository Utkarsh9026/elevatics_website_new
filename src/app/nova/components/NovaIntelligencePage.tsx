import React from 'react'

const NovaIntelligencePage = () => {
  return (
    <div className="w-full relative mt-16 sm:mt-20 md:mt-25 lg:mt-33">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex justify-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-center">All-new intelligence.</h2>
        </div>
      </div>

      <div className="w-full relative pt-8 sm:pt-10 md:pt-13 pb-16 sm:pb-24 md:pb-32">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: "linear-gradient(180deg, rgba(163, 189, 224, 0) 0%, #A3BDE0 32.36%)"
          }}
        />

        <div className="container py-6 sm:py-8 md:py-11 mx-auto px-4 sm:px-6 md:px-8 flex flex-col items-center">
          <h2 className='text-lg sm:text-xl md:text-xl font-normal text-center mb-3 sm:mb-4'>NOVA brings cutting-edge AI to your vehicle</h2>
          <p className='text-sm sm:text-base md:text-base font-normal text-center max-w-2xl text-gray-700 px-2'>
            Transform every journey with voice commands that understand context, anticipate
            needs, and keep drivers focused on what matters most.
          </p>
        </div>
      </div>
      {/* Intelligence Image Section */}
      <div className="w-full relative">
        {/* Top fade gradient overlay */}
        <div
          className="absolute top-0 left-0 right-0 h-[100px] sm:h-[150px] md:h-[200px] z-10"
          style={{
            background: "linear-gradient(180deg, rgba(163, 189, 224, 0.9) 0%, rgba(120, 150, 200, 0.9) 50%, rgba(163, 189, 224, 0) 100%)"
          }}
        />
        <img
          src="/images/nova_intelligence_hero.png"
          alt="Nova Intelligence"
          className="w-full h-auto"
        />
      </div>
    </div>
  )
}

export default NovaIntelligencePage