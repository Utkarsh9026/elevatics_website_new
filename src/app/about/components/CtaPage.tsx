"use client";
import React from 'react'
import ContactPopup from '@/src/contactForm/page'

const CtaPage = () => {
  return (
    <div className="py-27 px-4 bg-[#f7f8ff]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-5xl font-bold mb-6 reveal-up">
          Ready to Transform <br />
          Your Business?
        </h2>
        
        {/* Subtext */}
        <p className="text-lg mb-10 text-gray-600 reveal-up delay-200">
          Join thousands of forward-thinking organizations already accelerating growth with Elevatics AI.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/products" className="px-8 py-3 cursor-pointer text-white rounded-full flex items-center shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105 reveal-left delay-300"  style={{ background: "linear-gradient(to right, #A59ADF 0%, 7.93650820851326%, #7F61C0 15.87301641702652%, 57.93650820851326%, #EB8A92 100%)" }}>
            Explore Our Products
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
          <ContactPopup
            triggerClassName="px-8 py-3 cursor-pointer bg-white text-gray-800 rounded-full border border-gray-300 hover:bg-gray-50 transition-all duration-300 hover:shadow-lg hover:scale-105 reveal-right delay-400"
            triggerLabel="Book a Discovery Call"
          />
        </div>
      </div>
    </div>
  )
}

export default CtaPage