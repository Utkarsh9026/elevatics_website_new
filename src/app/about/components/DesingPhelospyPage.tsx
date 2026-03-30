import React from 'react'

const DesingPhelospyPage = () => {
  return (
    <div className="w-full relative" style={{
      backgroundImage: "url('/images/experience_products.jpg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      height: '100vh',
    }}>
      <div className="flex flex-col max-w-3xl pl-[15%] 2xl:pl-[21%] 2xl:max-w-4xl pt-16">
          <p className="text-gray-400 text-md md:text-lg lg:text-xl mb-9">We don&apos;t build products, we carve experiences.</p>
          <h2 className="text-white text-xl md:text-2xl lg:text-4xl font-medium leading-tight">
            We start with a vision to disrupt, then craft addictive, visually appealing, and comfortable user journeys from the ground up.
          </h2>
        </div>
    </div>
  )
}

export default DesingPhelospyPage