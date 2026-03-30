import React, { useState, useEffect } from 'react'
import Image from 'next/image'

const SolutionPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    
    return () => clearTimeout(timer);
  }, []);

  const handleCardHover = (index: number | null) => {
    setHoveredCard(index);
  };

  return (
    <section className={`py-12 sm:py-20 md:py-28 lg:py-35 bg-[#F5F5F5] reveal-section ${isVisible ? 'visible' : ''}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-4xl mx-auto text-center mb-8 sm:mb-12 md:mb-16 transition-all duration-700">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium text-gray-700 mb-4 sm:mb-6 transition-all duration-500 hover:text-gray-900 reveal-up">
            We build meaningful intelligent solutions that understand, analyze, predict and learn.
          </h1>
        </div>
        
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-xs sm:max-w-xl md:max-w-2xl mx-auto stagger-children ${isVisible ? 'visible' : ''}`}>
          {/* Predictive Analysis Card */}
          <div 
            className={`bg-gray-50 p-8 cursor-pointer rounded-lg text-center transition-all duration-500 hover:bg-white hover:shadow-lg ${hoveredCard === 0 ? 'scale-[1.02] shadow-lg' : ''}`}
            onMouseEnter={() => handleCardHover(0)}
            onMouseLeave={() => handleCardHover(null)}
          >
            <div className={`flex justify-center mb-4 transition-transform duration-500 ${hoveredCard === 0 ? 'scale-110' : ''}`}>
              <Image 
                src="/images/predective.png" 
                alt="Predictive Analysis" 
                width={37} 
                height={37} 
                className="object-contain transition-all duration-500" 
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 uppercase tracking-wider mb-2 transition-colors duration-300 hover:text-gray-900">Predictive Analysis</h3>
            <p className="text-sm text-gray-600 transition-all duration-300 hover:text-gray-800">
              Forecast trends and uncover insights with our enterprise-ready AI.
            </p>
          </div>
          
          {/* Data Mapping Card */}
          <div 
            className={`bg-gray-50 p-8 cursor-pointer rounded-lg text-center transition-all duration-500 hover:bg-white hover:shadow-lg ${hoveredCard === 1 ? 'scale-[1.02] shadow-lg' : ''}`}
            onMouseEnter={() => handleCardHover(1)}
            onMouseLeave={() => handleCardHover(null)}
          >
            <div className={`flex justify-center mb-4 transition-transform duration-500 ${hoveredCard === 1 ? 'scale-110' : ''}`}>
              <Image 
                src="/images/datamaping.png" 
                alt="Data Mapping" 
                width={37} 
                height={37} 
                className="object-contain transition-all duration-500" 
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 uppercase tracking-wider mb-2 transition-colors duration-300 hover:text-gray-900">Data Mapping</h3>
            <p className="text-sm text-gray-600 transition-all duration-300 hover:text-gray-800">
             Visualize and connect complex data for faster decisions.
            </p>
          </div>
          
          {/* Smart Automation Card */}
          <div 
            className={`bg-gray-50 p-8 cursor-pointer rounded-lg text-center transition-all duration-500 hover:bg-white hover:shadow-lg ${hoveredCard === 2 ? 'scale-[1.02] shadow-lg' : ''}`}
            onMouseEnter={() => handleCardHover(2)}
            onMouseLeave={() => handleCardHover(null)}
          >
            <div className={`flex justify-center mb-4 transition-transform duration-500 ${hoveredCard === 2 ? 'scale-110' : ''}`}>
              <Image 
                src="/images/smartautomation.png" 
                alt="Smart Automation" 
                width={37} 
                height={37} 
                className="object-contain transition-all duration-500" 
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 uppercase tracking-wider mb-2 transition-colors duration-300 hover:text-gray-900">Smart Automation</h3>
            <p className="text-sm text-gray-600 transition-all duration-300 hover:text-gray-800">
              Streamline operations with intelligent AI workflow automation.
            </p>
          </div>
          
          {/* Seamless Integration Card */}
          <div 
            className={`bg-gray-50 p-8 cursor-pointer rounded-lg text-center transition-all duration-500 hover:bg-white hover:shadow-lg ${hoveredCard === 3 ? 'scale-[1.02] shadow-lg' : ''}`}
            onMouseEnter={() => handleCardHover(3)}
            onMouseLeave={() => handleCardHover(null)}
          >
            <div className={`flex justify-center mb-4 transition-transform duration-500 ${hoveredCard === 3 ? 'scale-110' : ''}`}>
              <Image 
                src="/images/seamless.png" 
                alt="Seamless Integration" 
                width={37} 
                height={37} 
                className="object-contain transition-all duration-500" 
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 uppercase tracking-wider mb-2 transition-colors duration-300 hover:text-gray-900">Seamless Integration</h3>
            <p className="text-sm text-gray-600 transition-all duration-300 hover:text-gray-800">
              Connect systems and data through one unified AI agent platform.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SolutionPage