import React from 'react'

const AboutElevatics = () => {
  return (
    <div className="w-full flex flex-col items-center bg-gray-50">
      <div className="w-full max-w-5xl py-16 px-8 flex flex-col">
        {/* Top section */}
        <p className="text-xl md:text-2xl lg:text-4xl font-medium reveal-up mb-20">
          A powerful, unified platform that harnesses<br />
          advanced artificial intelligence
        </p>
        
        <div className="my-12"></div>
        
        {/* Middle section with gray text */}
        <div className="mb-35">
          <p className="text-xl md:text-2xl lg:text-4xl max-w-4xl reveal-up">
            Elevatics AI streamlines workflows and accelerates application 
            development. We eliminate the complexity of <span className="text-gray-400">AI implementation, 
            enabling organizations to rapidly build, deploy, and scale intelligent 
            applications</span> with unprecedented speed.
          </p>
        </div>
        
        {/* Three feature boxes */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* World-Class Talent */}
          <div className="bg-white rounded-xl p-6 shadow-xs">
            <h3 className="font-medium text-base mb-2">World-Class Talent</h3>
            <p className="text-sm text-gray-600">
              Our team is comprised of veterans from the world&apos;s leading 
              technology giants, bringing decades of experience in safety, 
              productivity, and operational scale.
            </p>
          </div>
          
          {/* Global R&D Network */}
          <div className="bg-white rounded-xl p-6 shadow-xs">
            <h3 className="font-medium text-base mb-2">Global R&D Network</h3>
            <p className="text-sm text-gray-600">
              We maintain strategic research and development partnerships 
              across Asia, US and Europe, ensuring that Elevatics AI integrates 
              the latest global advancements
            </p>
          </div>
          
          {/* Legacy of Safety */}
          <div className="bg-white rounded-xl p-6 shadow-xs">
            <h3 className="font-medium text-base mb-2">Legacy of Safety</h3>
            <p className="text-sm text-gray-600">
              Rooted in the rigorous standards of our AI is built with 
              a &quot;safety-first&quot; philosophy.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutElevatics