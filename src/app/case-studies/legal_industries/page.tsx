import Header from "@/src/landing/components/Header";
import LegalIndustriesHero from "./components/LegalIndustriesHero";
import NewFooter from "@/src/landing/components/NewFooter";
import LegalProblems from "./components/LegalProblems";
import LegalProcess from "./components/LegalProcess";
import LegalGoalAchieved from "./components/LegalGoalAchieved";
import TopAsianMetricsTable from "../top_asian_airline/components/TopAsianMetricsTable";
import LegalHighlights from "./components/LegalHighlights";
import LegalMetricsTable from "./components/LegalMetricsTable";

export default function LegalIndustriesPage() {
  return (
   <div className="w-full h-full">
      <div className="relative">
        <LegalIndustriesHero />
        <div className="absolute top-0 left-0 w-full">
          <Header />
        </div>
      </div>
    
     <div className="max-w-4xl mx-auto w-full">
       <LegalProblems />

      <LegalProcess />

      <LegalGoalAchieved />

      <LegalMetricsTable />

      <LegalHighlights />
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