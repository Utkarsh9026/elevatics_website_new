import type { Metadata } from "next";
import Header from "@/src/landing/components/Header";
import NewContact from "@/src/landing/components/NewContact";
import NewFooter from "@/src/landing/components/NewFooter";
import CategoriesHero from "./components/CategoriesHero";
import CategoriesGrid from "./components/CategoriesGrid";

export const metadata: Metadata = {
  title: "AI Case Studies | Enterprise AI Automation Success Stories | Elevatics AI",
  description:
    "Explore real-world case studies by Elevatics AI across automotive, aviation, compliance, and smart systems. See how AI automation improves efficiency and eliminates manual workflows.",
  keywords:
    "AI case studies, AI automation case studies, enterprise AI success stories, workflow automation examples, AI implementation case studies, AI transformation examples, business automation success stories",
  robots: "index, follow",
  alternates: {
    canonical: "https://elevstics-website.vercel.app/categories",
  },
  openGraph: {
    title: "AI Case Studies | Elevatics AI",
    description: "Real-world AI automation success stories across industries.",
    type: "website",
    url: "https://elevstics-website.vercel.app/categories",
    images: [
      {
        url: "https://elevstics-website.vercel.app/og-image.jpg",
      },
    ],
  },
};

export default function CategoriesPage() {
  return (
    <div className="w-full h-full">
      {/* Hero with Header overlaid */}
      <div className="relative">
        <CategoriesHero />
        <div className="absolute top-0 left-0 w-full">
          <Header />
        </div>
      </div>

      {/* Case studies grid */}
      <CategoriesGrid />

      {/* Contact CTA */}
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

      {/* Footer */}
      <NewFooter />
    </div>
  );
}
