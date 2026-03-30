"use client";
import Header from "@/src/landing/components/Header";
import Image from "next/image";
import React from "react";
import HeroSection from "@/src/technology/components/HeroSection";
import { useEffect } from "react";
import { initAllAnimations } from "@/src/landing/animations";
import "@/src/landing/animations.css";
import NewFooter from "@/src/landing/components/NewFooter";
import Infrastructures from "./components/Infrastructures";

export default function ClientPage() {

  useEffect(() => {
    initAllAnimations();
    const observerOptions = {
      root: null, 
      rootMargin: "0px",
      threshold: 0.15, 
    };
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    };
    const observer = new IntersectionObserver(
      handleIntersection,
      observerOptions
    );

    const revealElements = document.querySelectorAll(".reveal-section");
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []); 

  return (
    <div className="h-full w-full overflow-x-hidden">
      <div className="relative">
        <HeroSection />
        <div className="absolute top-0 left-0 w-full">
          <Header />
        </div>
      </div>

      {/* AI Stack Image Section */}
      <section className="flex justify-center py-24 px-6 reveal-scale">
        <Image
          src="/images/AIStack 1.png"
          alt="Elevatics AI Integrated Stack"
          width={1400}
          height={900}
          priority
          className="h-auto w-full max-w-6xl"
        />
      </section>

      {/* Caption */}
      <section className="flex justify-center px-6 pb-24">
        <p className="max-w-4xl text-center text-lg leading-relaxed text-gray-800 reveal-up">
          By integrating a curated ecosystem of open-source powerhouses with our
          proprietary Elevatics Core™ internal tools, we deliver a stack that is
          both flexible and hyper-optimized.
        </p>
      </section>

      <section className="w-full h-full">
        <Infrastructures />
      </section>

      <section className="w-full bg-[#fafafa] py-24 px-6">
        {/* Title */}
        <h2 className="mb-16 text-center text-3xl md:text-4xl font-semibold text-gray-900">
          Our Architect Approach
        </h2>

        {/* Cards */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-3">
          <div className="bg-white p-5 h-[150px] rounded-xl">
            <h3 className="font-medium mb-1">Foundation First</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Right - sized hardware eliminates waste and ensures AI runs efficiently at the edge.
            </p>
          </div>

          <div className="bg-white p-5 h-[150px] rounded-xl">
            <h3 className="font-medium mb-1">Speed Through Custom Tools</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Proprietary integrations where open source needs optimization for production.
            </p>
          </div>

          <div className="bg-white p-5 h-[150px] rounded-xl">
            <h3 className="font-medium mb-1">Open Source Innovation</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Community - driven tools ensures flexibility, no vendor lock in, and continuous improvement.
            </p>
          </div>
        </div>
      </section>

      {/* why our stack wins */}
      <section className="w-full bg-white py-24 px-6">
        {/* Header */}
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 reveal-up">
            Why Our Stack Wins
          </h2>
          <p className="text-gray-600 text-lg reveal-up delay-200">
            Compare traditional AI development approaches with the Elevatics
            full-stack solution
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block max-w-6xl mx-auto reveal-scale">
          <div className="overflow-hidden rounded-2xl border shadow-sm">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-5 text-left font-semibold text-gray-700">
                    Feature
                  </th>
                  <th className="p-5 text-left font-semibold text-gray-700 border-l">
                    Traditional AI Development
                  </th>
                  <th className="p-5 text-left font-semibold text-gray-600 border-l">
                    Elevatics Full-Stack
                  </th>
                </tr>
              </thead>

              <tbody>
                {[
                  ["Time to Market", "✕ 6–12 months", "✓ 4–8 weeks"],
                  [
                    "Vendor Lock-In Risk",
                    "✕ High (proprietary APIs)",
                    "✓ Zero (open-source + custom)",
                  ],
                  [
                    "Transparency & Explainability",
                    "✕ Black-box models",
                    "✓ Full stack visibility",
                  ],
                  [
                    "Hardware Optimization",
                    "✕ Generic cloud GPUs",
                    "✓ Tailored for workload",
                  ],
                  [
                    "Cost Efficiency",
                    "✕ $$$$ (per-token billing)",
                    "✓ $$ (optimized usage)",
                  ],
                ].map(([feature, traditional, elevatics]) => (
                  <tr key={feature} className="border-t">
                    <td className="p-5 font-medium text-gray-900">{feature}</td>

                    {/* Vertical divider */}
                    <td className="p-5 text-gray-600 border-l">
                      {traditional}
                    </td>

                    {/* Vertical divider */}
                    <td className="p-5 font-medium text-gray-600 border-l">
                      {elevatics}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile table*/}
        <div className="md:hidden max-w-xl mx-auto space-y-6 reveal-up delay-300">
          {[
            {
              feature: "Time to Market",
              traditional: "✕ 6–12 months",
              elevatics: "✓ 4–8 weeks",
            },
            {
              feature: "Vendor Lock-In Risk",
              traditional: "✕ High (proprietary APIs)",
              elevatics: "✓ Zero (open-source + custom)",
            },
            {
              feature: "Transparency & Explainability",
              traditional: "✕ Black-box models",
              elevatics: "✓ Full stack visibility",
            },
            {
              feature: "Hardware Optimization",
              traditional: "✕ Generic cloud GPUs",
              elevatics: "✓ Tailored for workload",
            },
            {
              feature: "Cost Efficiency",
              traditional: "✕ $$$$ (per-token billing)",
              elevatics: "✓ $$ (optimized usage)",
            },
          ].map((item) => (
            <div key={item.feature} className="rounded-xl border p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold">{item.feature}</h3>

              <div className="mb-2 text-gray-600">{item.traditional}</div>

              <div className="font-medium text-green-600">{item.elevatics}</div>
            </div>
          ))}
        </div>
      </section>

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
        </div>
      </section>
      <NewFooter />
    </div>
  );
}
