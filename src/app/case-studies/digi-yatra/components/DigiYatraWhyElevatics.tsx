import Link from "next/link";

export default function DigiYatraWhyElevatics() {
  return (
    <section className="w-full bg-[#f9f9f9] px-6 sm:px-10 md:px-16 lg:px-24 py-14 sm:py-18 md:py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6">
          Why Choose Elevatics AI?
        </h2>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
          Elevatics AI brings a purpose-built enterprise platform that goes beyond generic chatbot
          solutions. For Digi Yatra, this meant deploying a deeply integrated, domain-specific AI
          that understands the nuances of airport operations and passenger needs.
        </p>
        <ul className="space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
          <li className="flex gap-3 items-start">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
            <span>Rapid deployment with pre-built aviation domain knowledge base</span>
          </li>
          <li className="flex gap-3 items-start">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
            <span>Enterprise-grade security compliant with DPDP and aviation data regulations</span>
          </li>
          <li className="flex gap-3 items-start">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
            <span>Proven scalability handling peak-hour airport traffic without degradation</span>
          </li>
          <li className="flex gap-3 items-start">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
            <span>Continuous learning pipeline that improves accuracy over time</span>
          </li>
          <li className="flex gap-3 items-start">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
            <span>Dedicated support team ensuring SLA-backed uptime and performance</span>
          </li>
        </ul>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          Through intelligent automation and truly conversational AI, Elevatics helped Digi Yatra
          transform a traditionally friction-heavy airport experience into a seamless, dignified
          journey for every passenger.
        </p>

        {/* Prev / Next navigation */}
        <div className="flex justify-between items-center mt-16 pt-8 border-t border-gray-200">
          <Link
            href="/categories"
            className="text-sm text-gray-500 hover:text-gray-800 transition-colors flex items-center gap-2"
          >
            <span>←</span>
            <span>Previous</span>
          </Link>
          <Link
            href="/categories"
            className="text-sm text-gray-500 hover:text-gray-800 transition-colors flex items-center gap-2"
          >
            <span>Next</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
