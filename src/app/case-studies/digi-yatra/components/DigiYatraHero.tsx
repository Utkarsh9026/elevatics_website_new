export default function DigiYatraHero() {
  return (
    <section className="relative w-full h-[280px] sm:h-[340px] md:h-[400px] overflow-hidden bg-gray-800">
      {/* Placeholder hero image */}
      <img
        src="https://placehold.co/1400x400/1e3a5f/ffffff?text=Digi+Yatra"
        alt="Digi Yatra hero"
        className="w-full h-full object-cover opacity-50"
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />

      {/* Title bottom-left */}
      <div className="absolute bottom-8 left-6 sm:left-10 md:left-14 max-w-md">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white leading-tight">
          Digi Yatra – Virtual Digi Buddy (AI Assistant)
        </h1>
      </div>
    </section>
  );
}
