import React from 'react'
import Link from 'next/link'

const NewContact = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-21 xl:py-23 bg-[#F5F5F5]">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 text-center">
        <div className="max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
          {/* Responsive heading */}
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-normal mb-4 sm:mb-5 md:mb-9 px-2 sm:px-4 leading-tight">
            Your ideas deserve intelligent execution.
          </h2>

          {/* Responsive subtext */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl font-normal mb-6 sm:mb-8 md:mb-10 px-2">
            Transform your business with Elevatics AI, a next-generation AI agent platform for enterprise automation and growth.
          </p>

          {/* Responsive button */}
          <Link
            href="#"
            className="inline-block text-sm sm:text-base md:text-lg bg-[#DEDCDB] hover:bg-gray-300 text-black font-normal py-2.5 px-4 sm:py-3 sm:px-6 md:py-3.5 md:px-8 lg:py-4 lg:px-10 rounded-full transition-all duration-300 hover:shadow-lg"
          >
            Request a demo
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NewContact