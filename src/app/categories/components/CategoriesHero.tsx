export default function CategoriesHero() {
  return (
    <section className="relative w-full overflow-hidden bg-gray-900">
      {/* Hero image */}
      <img
        src="/images/case _study_hero.png"
        alt="Case studies hero"
        className="w-full h-auto block"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Text */}
      <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-10 md:bottom-12 md:left-17">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-white">
          Case studies
        </h1>
      </div>

      {/* Sub-heading top right
      <div className="absolute top-4 right-6 sm:top-6 sm:right-10">
        <span className="text-white/70 text-xs sm:text-sm">Sub heading</span>
      </div> */}
    </section>
  );
}
