"use client";
import Header from "@/src/landing/components/Header";
import React from "react";
import HeroSection from "@/src/products/components/HeroSection";
import { useEffect } from "react";
import ProductCard from "@/src/products/components/ProductCard";
import NewFooter from "@/src/landing/components/NewFooter";
import "@/src/landing/animations.css";
import { initAllAnimations } from "@/src/landing/animations.js";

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

      <section className="w-full bg-white">
        {/* Content */}
        <div className="flex justify-center py-35">
          <p className="max-w-5xl text-center text-3xl leading-relaxed text-gray-900 reveal-up">
            Elevatics bring a suite of ready-to-deploy AI products designed to
            integrate seamlessly into your business, vehicle, product, services
            and in your vision.
          </p>
        </div>
      </section>

      {/* PRODUCTS sections*/}
      <section className="w-full bg-white py-20 px-6 space-y-32 mb-19">
        {/* Connected Car */}
        <div className="reveal-left">
          <ProductCard
            title="The Connected Car Ecosystem"
            description="From Vehicle to Companion. A full-stack telematics and fleet management solution that redefines the commute. It’s not just a dashboard; it’s an intelligent co-pilot built on the Gauss Moto legacy. Fleet Intelligence: Real-time optimization and predictive maintenance for entire fleets. Safe-Commute: AI-driven safety alerts and environmental awareness. The Commute Companion: Personalized in-vehicle assistance that makes every journey efficient and enjoyable"
            imageSrc="/images/connected_car.png"
            imageAlt="Connected Car Ecosystem"
          />
        </div>

        {/* NOVA */}
        <div className="reveal-right">
          <ProductCard
            title="NOVA"
            description="The End of the Keyboard. NOVA is a zero-input voice intelligence system. It doesn't just 'recognize' commands; it understands your internal data and tools through natural, human conversation. Stop typing. Start talking. Context-Aware: Integrates with your private ecosystem to answer complex internal queries. Fluid Interaction: Listen, learn, and respond with human-grade latency. Invisible UI: Designed for a world where your voice is the only interface you need."
            imageSrc="/images/nova_image.png"
            imageAlt="Nova Voice Intelligence"
            reverse
          />
        </div>

        {/* iResearcher */}
        <div className="reveal-left">
          <ProductCard
            title="iResearcher"
            description="Intelligence, Not Just Information. The world doesn't need more search results; it needs more insights. iResearcher bypasses the surface-level web to find meaningful, deep-tier intelligence on any topic. Subjective Relevance: It learns what matters to you, not what a search engine thinks is popular. Deep Synthesis: Aggregates and analyzes disparate data points into cohesive, actionable reports. Fact-First: Built to prioritize accuracy over noise."
            imageSrc="/images/iresearcher.png"
            imageAlt="iResearcher"
          />
        </div>

        {/* Enterprise Support AI */}
        <div className="reveal-right">
          <ProductCard
            title="Enterprise Support AI"
            description="Your Collective Knowledge, Personified. Turn your historical data and private repositories into your most elite employee. Deployable as a customer-facing support agent or an internal technical assistant. Hyper-Personalized: Trained exclusively on your data, documentation, and brand voice. Omni-Role: Seamlessly switches between sales closer, technical support, and internal knowledge base. Persistent Learning: Grows more intelligent with every query and interaction."
            imageSrc="/images/ai_support.png"
            imageAlt="Enterprise Support AI"
            reverse
          />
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
          <div className="mt-24 w-3/4 mx-auto h-px" style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.25), transparent)" }} />
        </div>
      </section>
      <NewFooter />
    </div>
  );
}
