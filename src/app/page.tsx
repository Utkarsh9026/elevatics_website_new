"use client";
import HeroSection from "../landing/components/HeroSection";
import Header from "../landing/components/Header";
import SolutionPage from "../landing/components/SolutionPage";
import AgentsPage from "../landing/components/AgentsPage";
import IndustryCard from "../landing/components/IndustryCard";
import { useEffect } from "react";
import NewFooter from "../landing/components/NewFooter";
import NewContact from "../landing/components/NewContact";
import "../landing/animations.css";
import { initAllAnimations } from "../landing/animations";
import IndustriesSection from "../landing/components/IndustriesSection";
import ClientSection from "../landing/components/ClientSection";
import VisionText from "../landing/components/VisionText";
import NovaDesc from "../landing/components/NovaDesc";

export default function Home() {
  useEffect(() => {
    initAllAnimations();
  }, []);

  return (
    <div className="h-full w-full overflow-x-hidden">
      {/* Hero and Header Section */}
      <div className="relative">
        <HeroSection />
        <div className="absolute top-0 left-0 w-full">
          <Header />
        </div>
      </div>
      
      {/* Solutions Section */}
      <div className="w-full">
        <SolutionPage />
      </div>
      
      {/* Agents Section */}
      <div className="w-full">
        <AgentsPage />
      </div>

      {/* Nova Description */}
      <div className="w-full">
        <NovaDesc />
      </div>
      
      {/* Industries Section */}
      <div className="bg-[#F5F5F5] w-full py-12 sm:py-16 md:py-24 lg:py-35">
        <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 md:space-y-20 lg:space-y-25">
          {/* Header */}
          <section className="text-center max-w-xl sm:max-w-3xl md:max-w-4xl lg:max-w-5xl mx-auto">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium text-gray-600 mb-4 sm:mb-6 md:mb-9 reveal-up">
              Industries & Challenges
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-800 reveal-up delay-200 px-2 sm:px-0">
              Every business is unique, so we build tailored solutions powered by our enterprise AI platform and intelligent automation systems.
            </p>
          </section>
          <IndustriesSection />
        </main>
      </div>
      
      {/* Client Section */}
      <div className="w-full">
        <ClientSection />
      </div>
      
      {/* Vision Section */}
      <div className="w-full py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative w-full rounded-3xl overflow-hidden">
            <img
              src="/images/vision.png"
              alt="Vision"
              className="w-full h-auto block"
              style={{ minHeight: "500px", objectFit: "cover" }}
            />
            <div className="absolute inset-0 rounded-3xl" />
            <div className="absolute inset-0 p-8 sm:p-12 md:p-16 flex items-center">
              <VisionText />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="w-full">
        {/* <NewContact /> */}
         {/* CTA Section */}
      <section className="w-full bg-black py-24 md:py-32">
        <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal max-w-4xl mx-auto mb-16">
            Your ideas deserve more than innovation they deserve intelligent execution.
          </h2>
          
          <a 
            href="#" 
            className="bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-full font-normal text-lg transition-colors"
          >
            Get Started Free
          </a>
          <div className="mt-24 w-3/4 mx-auto h-px" style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.25), transparent)" }} />
        </div>
      </section>
      </div>
      
      {/* Footer */}
      <div className="w-full">
        <NewFooter />
      </div>
    </div>
  );
}
