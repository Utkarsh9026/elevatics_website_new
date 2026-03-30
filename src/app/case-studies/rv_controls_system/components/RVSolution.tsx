export default function RVSolution() {
  const aiPlatformData = [
    { benefit: "Centralized control", outcome: "All RV systems managed from one intuitive interface" },
    { benefit: "Ease of use", outcome: "Consistent, gesture-friendly UI with minimal learning curve" },
    { benefit: "Real-time control", outcome: "Instant monitoring, instant feedback, and live status updates" },
    { benefit: "Automation presets", outcome: 'One-touch scenes (e.g., "Sleep", "Travel", "Camping")' },
    { benefit: "Enhanced UX", outcome: "Smooth, responsive interactions that reduce driver distraction" },
  ];

  const webPlatformData = [
    { benefit: "Remote access", outcome: "Control and configure systems from anywhere via browser or mobile web" },
    { benefit: "Live visibility", outcome: "Real-time dashboards for energy, climate, security, and water usage" },
    { benefit: "System synchronization", outcome: "Seamless state sync between HMI and web (no conflicting commands)" },
    { benefit: "Data-driven decisions", outcome: "Usage analytics, alerts, and trend reports for better planning" },
    { benefit: "Scalability", outcome: "API-first architecture ready for third-party integrations and fleet expansion" },
  ];

  return (
    <section className="w-full bg-white px-6 sm:px-8 md:px-10 lg:px-14 py-12 sm:py-16 md:py-20">
      {/* The Solution */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-6">
        The Solution
      </h2>
      <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-3">
        Elevatics AI designed a <strong>centralized control ecosystem:</strong>
      </p>
      <ul className="space-y-4 text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
        <li className="flex gap-3 items-start">
          <span className="mt-[0.8rem] w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>
            <strong>In-vehicle HMI dashboard:</strong><br />
            A touch-optimized, automotive-grade interface for instant control of lighting, water, climate, security, and energy systems.
          </span>
        </li>
        <li className="flex gap-3 items-start">
          <span className="mt-[0.8rem] w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
          <span>
            <strong>Web platform:</strong><br />
            A cloud-connected portal for remote monitoring, scheduling, diagnostics, and user management.
          </span>
        </li>
      </ul>
      <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-16">
        Both components are connected via a <strong>unified backend and API layer</strong>, enabling synchronized data flow, over-the-air updates, and scalable integration with future hardware.
      </p>

      {/* AI Platform – Benefit/Outcome table */}
      <p className="text-base sm:text-lg text-gray-500 font-medium mb-4">
        HMI Dashboard – In-Vehicle Experience
      </p>
      <div className="w-full overflow-x-auto rounded-xl border border-gray-200 mb-16">
        <table className="w-full text-base sm:text-lg text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-5 py-4 font-semibold text-gray-700 w-1/3">Benefit</th>
              <th className="px-5 py-4 font-semibold text-gray-700 w-2/3">Outcome</th>
            </tr>
          </thead>
          <tbody>
            {aiPlatformData.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
                <td className="px-5 py-4 text-gray-800 font-medium">{row.benefit}</td>
                <td className="px-5 py-4 text-gray-600" dangerouslySetInnerHTML={{ __html: row.outcome }} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Web Platform – HMI Experience table */}
      <p className="text-base sm:text-lg text-gray-500 font-medium mb-4">
        Web Platform – Remote Experience
      </p>
      <div className="w-full overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-base sm:text-lg text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-5 py-4 font-semibold text-gray-700 w-1/3">Benefit</th>
              <th className="px-5 py-4 font-semibold text-gray-700 w-2/3">Outcome</th>
            </tr>
          </thead>
          <tbody>
            {webPlatformData.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
                <td className="px-5 py-4 text-gray-800 font-medium">{row.benefit}</td>
                <td className="px-5 py-4 text-gray-600">{row.outcome}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
