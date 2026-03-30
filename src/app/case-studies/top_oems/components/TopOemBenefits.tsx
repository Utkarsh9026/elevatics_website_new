export default function TopOemBenefits() {
  const goals = [
    { metric: "Maintenance Costs", before: "$2,500/vehicle/year", after: "$1,200", roi: "-52%" },
    { metric: "Charging Efficiency", before: "65%", after: "92%", roi: "+42%" },
    { metric: "Remote Uptime", before: "40%", after: "98%", roi: "+145%" },
    { metric: "Downtime", before: "15 hrs/month", after: "2 hrs", roi: "-87%" },
    { metric: "NPS Score", before: "72", after: "94", roi: "+31 pts" },
  ];

  return (
    <section className="w-full bg-white px-6 sm:px-8 md:px-10 lg:px-14 py-12 sm:py-16 md:py-20">
        {/* Benefits & Why Choose Us */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-8">
          Benefits &amp; Why Choose Us
        </h2>
        <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-30">
          Achieved 52% lower maintenance costs, 42% better charging efficiency, and 98% remote
          uptime. Our scalable, secure stack (React Native, AWS IoT, ML models) ensures OEM
          customization, ISO compliance, and quick ROI—proven for luxury fleets. Top OEMs select
          us for innovation and reliability.
        </p>

       

        {/* Goals Achieved table */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-8">
          Goals Achieved
        </h2>
        <div className="w-full overflow-x-auto rounded-xl border border-gray-200 mb-30">
          <table className="w-full text-sm sm:text-base text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-5 py-4 font-semibold text-gray-700 w-1/4">Metric</th>
                <th className="px-5 py-4 font-semibold text-gray-700 w-1/4">Before</th>
                <th className="px-5 py-4 font-semibold text-gray-700 w-1/4">After</th>
                <th className="px-5 py-4 font-semibold text-gray-700 w-1/4">ROI</th>
              </tr>
            </thead>
            <tbody>
              {goals.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
                  <td className="px-5 py-4 text-gray-800 font-medium">{row.metric}</td>
                  <td className="px-5 py-4 text-gray-500">{row.before}</td>
                  <td className="px-5 py-4 text-gray-800">{row.after}</td>
                  <td className="px-5 py-4 text-gray-800">
                    {row.roi}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
{/* 
        <p className="text-sm sm:text-base text-gray-500 mt-7 leading-relaxed">
          Delivered seamless remote management, predictive alerts, optimized charging, and personalized navigation—enhancing owner satisfaction and reducing service needs.
        </p> */}

         {/* Highlights & Key Insights */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-8">
          Highlights &amp; Key Insights
        </h2>
        <ul className="space-y-3 text-base sm:text-lg text-gray-700 leading-relaxed mb-23">
          <li className="flex gap-3 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
            <span>Unified EV Control: Single app for remote access, charging, diagnostics, and navigation.</span>
          </li>
          <li className="flex gap-3 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
            <span>Predictive Health: AI-driven scores cut maintenance by 52%.</span>
          </li>
          <li className="flex gap-3 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
            <span>Key Insight: Cloud digital twin boosts uptime to 98%, transforming luxury EV ownership.</span>
          </li>
        </ul>
    </section>
  );
}
