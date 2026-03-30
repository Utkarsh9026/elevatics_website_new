export default function TopAsianMetricsTable() {
 const roiData = [
    { metric: "Manual Queries", before: "10,000/day", after: "3,000/day", roi: "-70%" },
    { metric: "Resolution Time", before: "10 mins", after: "30 secs", roi: "-95%" },
    { metric: "Helpdesk Load", before: "80% manual", after: "20% manual", roi: "-75%" },
    { metric: "User Adoption", before: "60%", after: "92%", roi: "+53%" },
    { metric: "NPS Score", before: "65", after: "88", roi: "+35 pts" },
  ];
  return (
   <section className="w-full bg-white px-6 sm:px-8 md:px-10 lg:px-14">
       {/* Goals Achieved table */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-8">
          Numbers of ROI
        </h2>
        <div className="w-full overflow-x-auto rounded-xl border border-gray-200">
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
              {roiData.map((row, i) => (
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
    </section>
  );
}