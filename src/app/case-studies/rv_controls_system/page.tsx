import type { Metadata } from "next";
import Header from "@/src/landing/components/Header";
import NewFooter from "@/src/landing/components/NewFooter";
import RVHero from "./components/RVHero";
import RVProblem from "./components/RVProblem";
import RVSolution from "./components/RVSolution";
import RVExperienceFlow from "./components/RVExperienceFlow";
import RVKeyHighlights from "./components/RVKeyHighlights";

export const metadata: Metadata = {
  title: "Smart RV Control System | HMI & Web Platform Case Study | Elevatics AI",
  description:
    "Explore how Elevatics AI developed a smart RV control system with HMI dashboard and web platform for seamless control, automation, and enhanced user experience.",
  keywords:
    "RV control system, smart RV automation, HMI dashboard system, IoT vehicle control, smart vehicle interface, RV automation platform, IoT dashboard case study",
  robots: "index, follow",
  alternates: {
    canonical: "https://elevstics-website.vercel.app/categories/rv-control-system",
  },
  openGraph: {
    title: "Smart RV Control System | Elevatics AI",
    description: "HMI dashboard and web platform for smart RV automation.",
    type: "article",
    url: "https://elevstics-website.vercel.app/categories/rv-control-system",
    images: [
      {
        url: "https://elevstics-website.vercel.app/og-image.jpg",
      },
    ],
  },
};

export default function RVControlsSystem() {
  return (
    <div className="w-full h-full">
      <div className="relative">
        <RVHero />
        <div className="absolute top-0 left-0 w-full">
          <Header />
        </div>
      </div>

     <div className="max-w-4xl mx-auto w-full">
       <RVProblem />

      <RVSolution />

      <RVExperienceFlow />

      <RVKeyHighlights />
     </div>

      {/* CTA Section */}
      <section className="w-full bg-black py-24 md:py-32 mt-10">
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