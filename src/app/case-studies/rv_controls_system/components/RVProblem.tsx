export default function RVProblem() {
  return (
    <section className="w-full bg-white px-6 sm:px-8 md:px-10 lg:px-14 pt-16 sm:pt-24 pb-12 sm:pb-16">
      {/* Intro paragraph */}
      <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-5">
        Elevatics AI created a <strong>unified HMI dashboard and web platform</strong> for a leading
        RV manufacturer, integrating lighting, water, climate, security, and energy systems into a
        single intelligent ecosystem.
      </p>
      <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-20">
        Users gain <strong>real-time control in-vehicle</strong> via the HMI and{" "}
        <strong>remote access anywhere</strong> via the web platform, all powered by a shared backend.
      </p>

      {/* The Problem */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-8">
        The Problem
      </h2>
      <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-3">
        RV systems operated in silos—each with its own controls, interfaces, and manual workflows—resulting in:
      </p>
      <ul className="space-y-1 text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
        <li className="flex gap-3 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>Fragmented control across multiple subsystems</span>
        </li>
        <li className="flex gap-3 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>High manual effort and user confusion</span>
        </li>
        <li className="flex gap-3 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>Limited real-time visibility and diagnostics</span>
        </li>
        <li className="flex gap-3 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>No remote or pre-trip monitoring capabilities</span>
        </li>
      </ul>
      <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
        This fragmented architecture directly impacted <strong>user satisfaction, operational efficiency, and maintenance complexity</strong>.
      </p>
    </section>
  );
}
