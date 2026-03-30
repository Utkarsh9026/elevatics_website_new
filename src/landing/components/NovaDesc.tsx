export default function NovaDesc() {
  return (
    <section className="relative w-full bg-black overflow-hidden" style={{ maxHeight: '156vh' }}>
      {/* Full image — not cropped */}
      <img
        src="/images/usecase1.png"
        alt="Nova in-car AI"
        className="w-full h-auto block"
        style={{ maxHeight: '156vh', objectFit: 'cover', objectPosition: 'center top' }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Text Content overlaid on upper portion */}
      <div className="absolute inset-0 flex flex-col items-center text-center px-6 pt-12 sm:pt-16 md:pt-20 max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white leading-tight mb-4">
          Meet Nova — The Intelligence Driving the Future of Vehicles
        </h1>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-7 max-w-sm sm:max-w-md">
          Nova is a next-generation, voice-powered AI assistant built for connected vehicles. It
          understands context, intent, and real-time vehicle data to deliver safer driving, smarter
          decisions, and truly human-like in-car experiences. From hands-free communication and
          intelligent search to vehicle diagnostics and proactive care, Nova transforms cars into
          intelligent companions.
        </p>
        <a href="/nova" className="px-6 py-2.5 cursor-pointer rounded-full border border-white text-white text-sm font-medium hover:bg-white hover:text-black transition-colors duration-200">
          Learn More
        </a>
      </div>
    </section>
  );
}