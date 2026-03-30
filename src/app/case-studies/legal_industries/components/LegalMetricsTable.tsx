export default function LegalMetricsTable() {
   const roiData = [
    { metric: "Audit Time", before: "5 days/entry", after: "10 mins", roi: "-97%" },
    { metric: "Compliance Rate", before: "65%", after: "95%", roi: "+46%" },
    { metric: "Penalty Fines", before: "$50K/year", after: "$5K/year", roi: "-90%" },
    { metric: "Query Resolution", before: "2 hours", after: "5 mins", roi: "-96%" },
    { metric: "Manual Effort", before: "80 hrs/month", after: "15 hrs", roi: "-81%" },
  ];
  return (
   <section className="w-full bg-white px-6 sm:px-8 md:px-10 lg:px-14">
       {/* Goals Achieved table */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-8">
          ROI Improved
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