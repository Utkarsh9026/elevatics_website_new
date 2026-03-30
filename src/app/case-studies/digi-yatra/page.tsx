import Header from "@/src/landing/components/Header";
import NewFooter from "@/src/landing/components/NewFooter";
import DigiYatraHero from "./components/DigiYatraHero";
import DigiYatraProblem from "./components/DigiYatraProblem";
import DigiYatraHowItSolves from "./components/DigiYatraHowItSolves";
import DigiYatraBenefits from "./components/DigiYatraBenefits";
import DigiYatraWhyElevatics from "./components/DigiYatraWhyElevatics";

export default function DigiYatraPage() {
  return (
    <div className="w-full h-full">
      {/* Hero with Header overlaid */}
      <div className="relative">
        <DigiYatraHero />
        <div className="absolute top-0 left-0 w-full">
          <Header />
        </div>
      </div>

      {/* The Problem It Solves */}
      <DigiYatraProblem />

      {/* How It Solves the Problem */}
      <DigiYatraHowItSolves />

      {/* Benefits Achieved */}
      <DigiYatraBenefits />

      {/* Why Choose Elevatics AI */}
      <DigiYatraWhyElevatics />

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
