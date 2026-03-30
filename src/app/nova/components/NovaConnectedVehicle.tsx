import React from 'react'
import Image from 'next/image'

const NovaConnectedVehicle = () => {
  return (
    <div className="w-full py-16 sm:py-24 md:py-32 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal mb-12 sm:mb-16 md:mb-19 text-center">
        Connected Vehicle <br />
        <span className="inline-block mt-2 sm:mt-3">Intelligence with Nova</span>
      </h2>

      <div className="flex flex-col space-y-5 sm:space-y-6 md:space-y-7 max-w-[700px] mx-auto">
        {/* Constant Connectivity Section */}
        <div className="rounded-2xl overflow-hidden relative h-[300px] sm:h-[350px] md:h-[400px] w-full">
          <div className="absolute inset-0">
            <Image
              src="/images/connectivity_1.png"
              alt="Constant Connectivity"
              width={1248}
              height={748}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 w-[60%] bg-linear-to-r from-[#F5F5F5] to-transparent" style={{ background: 'linear-gradient(250.21deg, rgba(9, 105, 119, 0) 13.61%, rgba(9, 105, 119, 0.56) 59.96%);' }}></div>
          </div>
          <div className="relative z-10 p-4 sm:p-6 md:p-8 h-full max-w-xs sm:max-w-sm md:max-w-lg flex flex-col justify-start text-white pt-6 sm:pt-8 md:pt-12">
            <h3 className="text-2xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4">Constant Connectivity</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              Nova keeps you synced with your vehicle through real-time updates and seamless communication, no matter where you are.
            </p>
          </div>
        </div>

        {/* Intelligent Diagnostics & Proactive Vehicle Care */}
        <div className="rounded-2xl flex flex-col sm:flex-row overflow-hidden relative h-auto sm:h-[350px] md:h-[400px] w-full gap-4 sm:gap-0">
          <div className="flex-1 bg-[#0071E3] rounded-2xl p-4 sm:p-5 md:p-6 flex flex-col justify-center min-h-[250px] sm:min-h-0">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 md:mb-5 text-white">Intelligent Diagnostics</h3>
            <p className="text-sm sm:text-base leading-relaxed text-white">
              Transform your car into a smart system that tracks engine health, fuel data, and detects issues early—your vehicle&apos;s digital doctor.
            </p>
          </div>
          <div className="flex-1 bg-[#1D1D1F] rounded-2xl p-4 sm:p-5 md:p-6 sm:ml-4 flex flex-col justify-center min-h-[250px] sm:min-h-0">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 md:mb-5 text-white">Proactive Vehicle Care</h3>
            <p className="text-sm sm:text-base leading-relaxed text-white">
              Nova schedules maintenance, monitors diagnostics, and sends timely reminders to keep your vehicle in top shape.
            </p>
          </div>
        </div>

        {/* Human-Like Assistance Section */}
        <div className="rounded-2xl overflow-hidden relative h-[300px] sm:h-[350px] md:h-[400px] w-full">
          <div className="absolute inset-0">
            <Image
              src="/images/human_assistant.png"
              alt="Human-Like Assistance"
              width={1248}
              height={748}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 w-[60%] ml-auto bg-linear-to-r from-[#F5F5F5] to-transparent" style={{ background: 'linear-gradient(90deg, rgba(229, 229, 229, 0) 0%, #E5E5E5 64.81%)' }}></div>
          </div>
          <div className="relative z-10 p-4 sm:p-6 md:p-8 h-full flex flex-col justify-end max-w-xs sm:max-w-[300px] text-black pb-6 sm:pb-8 md:pb-12 ml-auto">
            <h3 className="text-2xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4">Human-Like Assistance</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              Shop with Nova&apos;s smart recommendations and voice-powered ease, turning browsing into a personalized, intuitive experience.
            </p>
          </div>
        </div>

        {/* From Machine to Companion Section */}
        <div className="rounded-2xl relative overflow-hidden h-auto sm:h-[350px] md:h-[400px] w-full bg-[#000000]">
          <div className='relative flex flex-col sm:flex-row h-full'>
            {/* Text Content - Left Side */}
            <div className="relative z-10 w-full sm:w-1/2 p-6 sm:p-8 md:p-9 flex flex-col justify-center text-white order-1 sm:order-1">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 sm:mb-5 md:mb-6">From Machine to Companion</h3>
              <p className="text-sm sm:text-base leading-relaxed">
                Nova makes your car an intuitive, connected ecosystem that monitors itself, guides you, and connects you instantly to support—making ownership easier and safer.
              </p>
            </div>

            {/* Image - Positioned on top of background */}
            <div className="md:absolute z-11 sm:right-0 sm:top-0 w-full sm:w-[58%] h-[250px] sm:h-full order-2 sm:order-2">
              <Image
                src="/images/hey_nova.png"
                alt="From Machine to Companion"
                width={1248}
                height={748}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NovaConnectedVehicle