export default function DigiYatraHowItSolves() {
  return (
    <section className="w-full bg-[#f9f9f9] px-6 sm:px-10 md:px-16 lg:px-24 py-14 sm:py-18 md:py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6">
          How It Solves the Problem
        </h2>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
          The Virtual Digi Buddy is an AI-powered conversational assistant deployed across Digi Yatra
          touchpoints — kiosks, mobile app, and web. It leverages Elevatics AI&apos;s natural language
          understanding to deliver seamless, personalised passenger experiences at scale. Key
          capabilities include:
        </p>
        <ul className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
          <li className="flex gap-3">
            <span className="mt-1 w-2 h-2 rounded-full bg-gray-400 flex-shrink-0" />
            <span>
              <strong className="text-gray-800">Real-time flight intelligence:</strong> Instantly
              provides gate changes, delays, boarding status and personalized travel advisories based
              on the passenger&apos;s booking.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 w-2 h-2 rounded-full bg-gray-400 flex-shrink-0" />
            <span>
              <strong className="text-gray-800">Multilingual support:</strong> Communicates fluently
              in regional and international languages, eliminating barriers for diverse passenger
              demographics.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 w-2 h-2 rounded-full bg-gray-400 flex-shrink-0" />
            <span>
              <strong className="text-gray-800">Contextual conversations:</strong> Handles multi-turn
              queries — from &ldquo;Where is my gate?&rdquo; to &ldquo;What restaurants are near gate B4 and are they
              vegetarian-friendly?&rdquo; — within a single session.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 w-2 h-2 rounded-full bg-gray-400 flex-shrink-0" />
            <span>
              <strong className="text-gray-800">Accessibility-first design:</strong> Voice-enabled
              interface with screen-reader compatibility for differently-abled travellers, reducing
              dependency on staff assistance.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 w-2 h-2 rounded-full bg-gray-400 flex-shrink-0" />
            <span>
              <strong className="text-gray-800">End-to-end journey companion:</strong> Assists from
              check-in through boarding and post-arrival, offering baggage tracking, lounge access
              details, and ground transport guidance.
            </span>
          </li>
        </ul>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mt-6">
          Integrated directly with Digi Yatra&apos;s existing passenger identity and flight data
          infrastructure, the assistant operates with zero additional data entry required from the
          passenger — truly frictionless and intelligent travel assistance.
        </p>
      </div>
    </section>
  );
}
