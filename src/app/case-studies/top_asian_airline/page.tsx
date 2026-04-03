import type { Metadata } from "next";
import Header from "@/src/landing/components/Header";
import TopAsianAirlineHero from "./components/TopAsianAirlineHero";
import NewFooter from "@/src/landing/components/NewFooter";
import TopAsianAirlineProblem from "./components/TopAsianAirlineProblem";
import TopAsianAirlineProcess from "./components/TopAsianAirlineProcess";
import TopAsianAirlineGoal from "./components/TopAsianAirlineGoal";
import TopAsianMetricsTable from "./components/TopAsianMetricsTable";

export const metadata: Metadata = {
  title: "Virtual AI Buddy for Aviation | AI Assistant Case Study | Elevatics AI",
  description:
    "Learn how Elevatics AI developed a virtual AI assistant for aviation to automate passenger queries, enhance experience, and reduce manual support workload.",
  keywords:
    "aviation AI assistant, virtual assistant aviation, airport AI chatbot, passenger support automation, aviation AI case study, AI chatbot aviation industry",
  robots: "index, follow",
  alternates: {
    canonical: "https://elevstics-website.vercel.app/categories/aviation-ai-buddy",
  },
  openGraph: {
    title: "Virtual AI Buddy for Aviation | Elevatics AI",
    description: "AI-powered virtual assistant for aviation and passenger experience.",
    type: "article",
    url: "https://elevstics-website.vercel.app/categories/aviation-ai-buddy",
    images: [
      {
        url: "https://elevstics-website.vercel.app/og-image.jpg",
      },
    ],
  },
};

export default function TopAsianAirlinePage() {
  return (
    <div className="w-full h-full">
      <div className="relative">
        <TopAsianAirlineHero />
        <div className="absolute top-0 left-0 w-full">
          <Header />
        </div>
      </div>

      {/* The Problem It Solves */}
     <div className="max-w-4xl mx-auto w-full">
       <TopAsianAirlineProblem />    

      {/* The Process */}
      <TopAsianAirlineProcess />

      {/* The Goal */}
      <TopAsianAirlineGoal />

      {/* ROI Table */}
      <TopAsianMetricsTable />
     </div>

       {/* CTA Section */}
      <section className="w-full bg-black py-24 md:py-32 mt-25">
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
          <div
            className="mt-24 w-3/4 mx-auto h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.25), transparent)" }}
          />
        </div>
      </section>

      <NewFooter />
    </div>
  );
}