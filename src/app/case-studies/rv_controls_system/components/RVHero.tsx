export default function RVHero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-gray-900">
      <img
        src="/images/rv_control.png"
        alt="Smart RV Control System hero"
        className="w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
      <div className="absolute bottom-10 left-6 sm:left-10 md:left-16 lg:left-17 max-w-6xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold text-white leading-tight">
          Smart RV Control System with HMI &amp; Web Platform
        </h1>
      </div>
    </section>
  );
}
