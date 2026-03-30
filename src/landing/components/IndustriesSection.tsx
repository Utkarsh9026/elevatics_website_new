"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";

type Industry = {
  title: string;
  description: string;
  image: string;
};

const industries: Industry[] = [
  {
    title: "Automotive",
    description:
      "Advanced automotive AI solutions for connected and intelligent mobility systems.",
    image: "/images/automotive.png",
  },
  {
    title: "Compliance",
    description:
      "Automate regulatory workflows using secure AI automation tools.",
    image: "/images/compliance.jpg",
  },
  {
    title: "SupplyChain",
    description:
      "Improve forecasting and efficiency with AI workflow automation.",
    image: "/images/supply_chain.jpg",
  },
  {
    title: "Consumer Electronics",
    description:
      "Smart AI integrations power personalized user experiences, faster diagnostics, and predictive maintenance for electronic devices.",
    image: "/images/consumer_electronics.jpg",
  },
  {
    title: "Learning & Development",
    description:
      "Personalized training and insights powered by AI apps for business.",
    image: "/images/learning.png",
  },
  {
    title: "IOT",
    description:
      "Connect devices and data with our scalable AI agent platform.",
    image: "/images/iot.jpg",
  },
];

export default function IndustryAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full max-w-xs sm:max-w-2xl md:max-w-4xl lg:max-w-6xl mx-auto px-4 py-8 sm:py-10 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 lg:gap-21 items-stretch md:h-auto">
        
        {/* Left Image - Hidden on mobile, shown first on larger screens */}
        <div className="relative w-full min-h-[250px] sm:min-h-[300px] md:min-h-[350px] lg:min-h-[400px] rounded-xl sm:rounded-2xl overflow-hidden order-2 md:order-1">
          <Image
            src={industries[activeIndex].image}
            alt={industries[activeIndex].title}
            fill
            className="object-cover transition-opacity duration-500"
            priority
          />
        </div>

        {/* Right Accordion - Shown first on mobile */}
        <div className="flex flex-col h-full space-y-1 sm:space-y-2 order-1 md:order-2 md:h-auto">
          {industries.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <div key={index} className="border-b border-gray-200 pb-2 sm:pb-3 md:pb-4">
                <button
                  onClick={() => setActiveIndex(index)}
                  className="flex cursor-pointer w-full items-center justify-between py-3 sm:py-4 text-left"
                >
                  <h3 className="text-base sm:text-lg font-normal text-gray-900">
                    {item.title}
                  </h3>

                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-40 sm:max-h-48 md:max-h-60 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-xs sm:text-sm text-gray-600 pr-4 sm:pr-6 pb-2 sm:pb-3">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
