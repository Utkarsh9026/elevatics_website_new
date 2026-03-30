export default function RVKeyHighlights() {
  return (
    <section className="w-full bg-white px-6 sm:px-8 md:px-10 lg:px-14 py-12 sm:py-16 md:py-20">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-8">
        Key Highlights
      </h2>
      <ul className="space-y-2 text-base sm:text-lg text-gray-700 leading-relaxed">
        <li className="flex gap-3 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>Unified control across <strong>lighting, water, climate, security, and energy</strong></span>
        </li>
        <li className="flex gap-3 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>Seamless integration of <strong>HMI + web platform</strong> on a single backend</span>
        </li>
        <li className="flex gap-3 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>Reduced manual effort through <strong>scenes, schedules, and automation</strong></span>
        </li>
        <li className="flex gap-3 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>Improved <strong>operational efficiency and user experience</strong> for both drivers and fleet managers</span>
        </li>
        <li className="flex gap-3 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>Continuous connectivity from <strong>vehicle to cloud to user</strong></span>
        </li>
      </ul>

      {/* Prev / Next navigation */}
      {/* <div className="flex justify-between items-center mt-20 pt-8 border-t border-gray-200">
        <a href="/case-studies/top_oems" className="text-sm sm:text-base text-gray-500 hover:text-gray-800 transition-colors">
          ← Previous
        </a>
        <a href="#" className="text-sm sm:text-base text-gray-500 hover:text-gray-800 transition-colors">
          Next →
        </a>
      </div> */}
    </section>
  );
}
