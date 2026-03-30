export default function RVExperienceFlow() {
  return (
    <section className="w-full bg-white px-6 sm:px-8 md:px-10 lg:px-14 py-12 sm:py-16 md:py-20">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-8">
        End-User Experience Flow
      </h2>
      <ol className="space-y-5 text-base sm:text-lg text-gray-700 leading-relaxed">
        <li className="flex gap-4 items-start">
          <span className="flex-shrink-0 text-base sm:text-lg font-semibold text-gray-800">1.</span>
          <span>
            <strong>In-vehicle control:</strong><br />
            The user interacts with the HMI dashboard to instantly turn on water, adjust climate, arm security, or switch lighting scenes.
          </span>
        </li>
        <li className="flex gap-4 items-start">
          <span className="flex-shrink-0 text-base sm:text-lg font-semibold text-gray-800">2.</span>
          <span>
            <strong>Remote setup &amp; monitoring:</strong><br />
            Before or during travel, the user opens the web platform to pre-condition the RV, check battery levels, or review diagnostics.
          </span>
        </li>
        <li className="flex gap-4 items-start">
          <span className="flex-shrink-0 text-base sm:text-lg font-semibold text-gray-800">3.</span>
          <span>
            <strong>Synchronized experience:</strong><br />
            Any change made on the HMI is immediately reflected on the web platform, and vice versa—ensuring a <strong>single, coherent system state</strong>.
          </span>
        </li>
      </ol>
    </section>
  );
}
