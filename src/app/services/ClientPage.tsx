"use client";
import Header from "@/src/landing/components/Header";
import Image from "next/image";
import React, { useEffect } from "react";
import HeroSection from "@/src/services/components/HeroSection";
import Card from "@/src/services/components/Card";
import "@/src/landing/animations.css";
import { initAllAnimations } from "@/src/landing/animations.js";
import NewFooter from "@/src/landing/components/NewFooter";

export default function ClientPage() {
  useEffect(() => {
    initAllAnimations();
  }, []); 

  return (
    <div className="h-full w-full overflow-x-hidden">
      <div className="relative">
        <HeroSection />
        <div className="absolute top-0 left-0 w-full">
          <Header />
        </div>
      </div>

      {/* Vision / Execution Section */}
      <section className="w-full px-6 md:px-16 py-23">
        <div className="w-full flex justify-center reveal-up">
          <h2 className="text-2xl md:text-3xl italic text-gray-900 leading-snug text-center max-w-3xl mb-17 px-6">
            If you want to build like the best, you have to execute like them.
          </h2>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-15 items-center">
          {/* Left Content */}
          <div className="space-y-10 reveal-left">
            <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-md">
              Everyone has a vision. <br />
              Very few have the discipline to execute it. Greatness isn&apos;t found
              in a brainstorm; it&apos;s found in the meticulous architecture of a
              system, the rigor of validation, and the talent that manages it.
            </p>
          </div>

          {/* Right Image */}
          <div className="flex md:justify-end reveal-right">
            <div className="relative w-full max-w-md h-105 md:h-120 rounded-2xl overflow-hidden">
              <Image
                src="/images/boyandman.png"
                alt="Vision and execution"
                fill
                className="object-cover img-fade-in"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-black px-6 md:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="flex items-center justify-center gap-4 mb-20 reveal-up">
            <h2 className="text-3xl text-white md:text-4xl font-mediumtext-center">
              Our Core Pillars: The Elevatics Ecosystem
            </h2>
          </div>

          {/* Card */}
          <div className="w-full text-white rounded-none px-10 md:px-20 py-16 reveal-up">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-2xl md:text-3xl font-normal text-white mb-10">
                Strategic Advisory &amp; Consulting
              </h3>

              <p className="text-white text-base md:text-lg leading-relaxed">
                Intelligence That Scales. Most strategies fail because they lack
                the &quot;how.&quot; We provide deep-tech guidance born from real-world
                experience across 25+ high-stakes industries. We move beyond
                high-level slide decks to deliver actionable roadmaps that
                mitigate hidden risks before they cost you a fortune.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-gray-50 py-32">
        <div className="max-w-3xl mx-auto px-6">
          {/* Heading */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-semibold text-black">
              Multi-Modal & Generative AI
            </h2>

            <p className="mt-6 text-gray-700 text-base leading-relaxed">
              We build intelligent applications that don&apos;t just process data—they
              perceive the world. Our solutions bridge the gap between human
              intent and machine action.
            </p>
          </div>

          {/* Cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-xs h-[230px]">
              <h3 className="text-lg font-medium">Vision</h3>
              <p className="mt-2 text-gray-600 text-sm">
                3D Pose analytics, Depth sensing, and scene recognition that
                understands physical space.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-xs h-[230px]">
              <h3 className="text-lg font-medium">Voice</h3>
              <p className="mt-2 text-gray-600 text-sm">
                Natural Language Understanding (NLU) and high-fidelity voice cloning
                that feels human.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-xs h-[230px]">
              <h3 className="text-lg font-medium">Generation</h3>
              <p className="mt-2 text-gray-600 text-sm">
                From virtual assistants to automated document synthesis,
                we create AI that creates value.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-6 md:px-20 py-32">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          {/* Left Image */}
          <div className="flex justify-center md:justify-start reveal-left">
            <div className="relative w-full max-w-xl h-[360px] md:h-[400px] rounded-[36px] overflow-hidden bg-[#F5D547]">
              <Image
                src="/images/gpu.png" 
                alt="Edge AI hardware"
                fill
                className="object-contain img-fade-in"
                priority
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="max-w-md reveal-right">
            <h2 className="text-2xl md:text-3xl font-semibold text-black">
              Edge AI & Optimization
            </h2>
            <p className="mt-8 text-gray-700 text-base leading-relaxed">
              True power is decentralized. We specialize in bringing heavy-duty
              intelligence to light-weight devices.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-black">
        {/* Top Heading */}
        <div className="px-6 md:px-20 py-23 text-center reveal-up">
          <h2 className="text-2xl text-white md:text-3xl font-semibold">
            End-to-End Product Development
          </h2>
          <p className="mt-4 text-lg text-white">
            Hardware and Software in Perfect Harmony.
          </p>
        </div>

        {/* Image with Overlay Text */}
        <div className="relative w-full h-[700px] 2xl:h-[900px] reveal">
          <Image
            src="/images/ladywithcomputer.png" 
            alt="End-to-end product development"
            fill
            className="object-cover img-fade-in"
            priority
          />

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />

          {/* Overlay Text */}
          <div className="absolute bottom-10 left-0 right-0 md:bottom-16 mx-auto max-w-md px-6 reveal-up delay-300">
            <p className="text-white text-xs opacity-60 mb-4">We don&apos;t build products, we carve experiences.</p>
            <p className="text-white text-xl md:text-2xl font-medium">
              The most successful products are those where the hardware and
              software are designed as one. We manage the entire lifecycle—from
              the first sketch of User Interaction (UI/UX) to the custom
              hardware engineering and final deployment.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full px-6 md:px-20 py-32">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="max-w-xl mx-auto reveal-left">
            <h2 className="text-2xl md:text-3xl font-semibold text-black text-center">
              Data Intelligence & Training
            </h2>
          </div>

          {/* Image Card */}
          <div className="mt-20 flex justify-center">
            <div className="relative w-full max-w-5xl h-[420px] md:h-[520px] rounded-[28px] overflow-hidden bg-black shadow-xl reveal-scale">
              <Image
                src="/images/training.png"
                alt="Data intelligence and training interface"
                fill
                className="object-contain p-6 img-fade-in"
                priority
              />
              <div className="absolute inset-0 rounded-[28px] ring-1 ring-white/10" />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-6 md:px-20 py-40">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-gray-700 text-base leading-relaxed max-w-3xl mx-auto reveal-up">
            Generic AI is a commodity. We provide data curation and custom model
            fine-tuning to turn your proprietary data into a defensible business
            asset.
          </p>

          {/* Main CTA */}
          <div className="mt-25 reveal-scale">
            <h2 className="text-3xl md:text-4xl font-semibold text-black">
              Ready to Build the Future?
            </h2>

            <p className="mt-6 text-lg text-gray-700">
              Let&apos;s turn your vision into reality.
            </p>
          </div>

          {/* Secondary CTA */}
          <div className="mt-13 reveal-up delay-300">
            <p className="text-lg text-gray-600 tracking-wide hover-lift">
              Partner with Elevatics
            </p>
          </div>
        </div>
      </section>
      <NewFooter />
    </div>
  );
}
