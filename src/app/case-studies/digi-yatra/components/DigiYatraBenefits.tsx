export default function DigiYatraBenefits() {
  const benefits = [
    "40% reduction in repetitive passenger queries handled by ground staff",
    "Increased passenger satisfaction scores across all Digi Yatra-enabled airports",
    "Average query resolution time reduced from 4 minutes to under 30 seconds",
    "Supports 12+ languages including Hindi, Tamil, Telugu, Bengali, and English",
    "24/7 availability with zero downtime dependency on human agents",
    "Scalable to 100,000+ concurrent passengers without performance degradation",
  ];

  return (
    <section className="w-full bg-white px-6 sm:px-10 md:px-16 lg:px-24 py-14 sm:py-18 md:py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6">
          Benefits Achieved
        </h2>
        <ul className="space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed mb-10">
          {benefits.map((benefit, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        {/* Placeholder image */}
        <div className="w-full rounded-2xl overflow-hidden bg-gray-100" style={{ aspectRatio: "16/7" }}>
          <img
            src="https://placehold.co/1200x525/e5e7eb/9ca3af?text=Benefits+Illustration"
            alt="Benefits illustration"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
