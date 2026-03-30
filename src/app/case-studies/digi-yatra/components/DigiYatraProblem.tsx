export default function DigiYatraProblem() {
  return (
    <section className="w-full bg-white px-6 sm:px-10 md:px-16 lg:px-24 py-14 sm:py-18 md:py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6">
          The Problem It Solves
        </h2>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
          Digi Yatra passengers often struggle with navigating airports, accessing real-time flight
          information, and receiving personalised assistance during their journey. Traditional
          information kiosks are static, queue-dependent, and unable to handle complex, contextual
          queries from travellers in multiple languages.
        </p>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
          Airport staff face an overwhelming volume of repetitive queries that could be automated,
          reducing operational costs and improving passenger satisfaction. Key challenges include:
        </p>
        <ul className="list-disc list-inside text-sm sm:text-base text-gray-600 leading-relaxed space-y-2 pl-2">
          <li>No personalised, real-time flight and gate update assistance</li>
          <li>Language barriers between passengers and ground staff</li>
          <li>Inability to handle multi-step, conversational queries at scale</li>
          <li>Poor accessibility for differently-abled travellers</li>
          <li>Fragmented experience across pre-boarding, boarding, and post-flight phases</li>
        </ul>
      </div>
    </section>
  );
}
