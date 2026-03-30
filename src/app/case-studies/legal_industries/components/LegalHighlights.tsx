export default function LegalHighlights() {
  return (
    <section className="w-full bg-white px-6 sm:px-8 md:px-10 lg:px-14 py-12 sm:py-16 md:py-33">
       {/* Highlights & Key Insights */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-8">
          Highlights &amp; Key Insights
        </h2>
        <ul className="space-y-3 text-base sm:text-lg text-gray-700 leading-relaxed">
          <li className="flex gap-3 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
            <span>At-a-Glance Compliance: CEO dashboard with filters, maps, and instant status</span>
          </li>
          <li className="flex gap-3 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
            <span>Automation Boost: Generates registers and checks compliance in minutes, not days.</span>
          </li>
          <li className="flex gap-3 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
            <span>Key Insight: AI legal assistant cuts query resolution by 90%, ensuring proactive adherence.</span>
          </li>
        </ul>
    </section>
  );
}