import type { Metadata } from "next";
import Header from "@/src/landing/components/Header";
import NewFooter from "@/src/landing/components/NewFooter";
import TopOemHero from "./components/TopOemHero";
import TopOemProblem from "./components/TopOemProblem";
import TopOemHowItSolves from "./components/TopOemHowItSolves";
import TopOemBenefits from "./components/TopOemBenefits";
import TopOemWhyElevatics from "./components/TopOemWhyElevatics";

export const metadata: Metadata = {
  title: "Digital Twin Platform for OEM EVs | Automotive AI Case Study | Elevatics AI",
  description:
    "Discover how Elevatics AI built a digital twin platform for OEM EVs enabling real-time vehicle insights, predictive analytics, and connected automotive intelligence.",
  keywords:
    "digital twin automotive, EV digital twin platform, automotive AI platform, connected vehicle system, predictive maintenance EV, OEM vehicle analytics, automotive AI case study",
  robots: "index, follow",
  alternates: {
    canonical: "https://elevstics-website.vercel.app/categories/digital-twin-platform",
  },
  openGraph: {
    title: "Digital Twin Platform for OEM EVs | Elevatics AI",
    description: "AI-powered digital twin platform for connected EV ecosystems.",
    type: "article",
    url: "https://elevstics-website.vercel.app/categories/digital-twin-platform",
    images: [
      {
        url: "https://elevstics-website.vercel.app/og-image.jpg",
      },
    ],
  },
};

export default function TopOemPage() {
  return (
    <div className="w-full h-full">
      {/* Hero with Header overlaid */}
      <div className="relative">
        <TopOemHero />
        <div className="absolute top-0 left-0 w-full">
          <Header />
        </div>
      </div>

      {/* The Problem It Solves */}
      <div className="max-w-4xl mx-auto w-full">
      <TopOemProblem />

      {/* How It Solves the Problem */}
      {/* <TopOemHowItSolves /> */}

      {/* Benefits Achieved */}
      <TopOemBenefits />

      {/* Why Choose Elevatics AI */}
      {/* <TopOemWhyElevatics /> */}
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
