export default function TopOemProblem() {
  return (
    <section className="w-full bg-white px-6 sm:px-8 md:px-10 lg:px-14 pt-16 sm:pt-30 pb-12 sm:pb-16">
      {/* Intro paragraph */}
      <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
        This case study showcases a cloud-connected mobile app creating a real-time digital twin
        for a top OEM&apos;s electric vehicles (EVs). Owners gain unified remote control over
        vehicle status, charging, health diagnostics, navigation, and settings via an intuitive
        interface.
      </p>

      {/* The Problem It Solves */}
      <div className="mt-30">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-black mb-5">
        Problems Solved &amp; Solutions
      </h2>
      <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
        EV owners face fragmented apps, reactive maintenance, and inefficient planning. The
        platform centralizes remote on/off, charging (status, schedules, cable unlock), health
        scores (battery/motor/brake diagnostics), maps (location/routes/POIs), and multi-vehicle
        management. Microservices, IoT sync, and AI deliver live metrics like battery %, tire
        pressure, and OTA updates.
      </p>
      </div>
    </section>
  );
}
