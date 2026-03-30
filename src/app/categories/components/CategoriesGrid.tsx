import Link from "next/link";

const caseStudies = [
  {
    id: 1,
    title: "Top OEMs",
    category: "Automotive",
    image: "/images/oem.jpg",
    dark: true,
    href: "/case-studies/top_oems",
  },
  {
    id: 2,
    title: "Top Asian airlines companies",
    category: "Aviation",
    image: "/images/aviation.png",
    dark: false,
    href: "/case-studies/top_asian_airline",
  },
  {
    id: 3,
    title: "Legal Industries",
    category: "Legal",
    image: "/images/legal2.jpg",
    dark: false,
    href: "/case-studies/legal_industries",
  },
  {
    id: 4,
    title: "North American Recreational vehicles",
    category: "Automotive",
    image: "/images/automative.jpg",
    dark: false,
    href: "/case-studies/rv_controls_system",
  },
  // {
  //   id: 5,
  //   title: "McLaren Digital Twin Platform",
  //   category: "Automotive",
  //   image: "https://placehold.co/600x400/111111/FF0000?text=McLaren",
  //   dark: true,
  //   href: "#",
  // },
  // {
  //   id: 6,
  //   title: "Digi Yatra – Virtual Digi Buddy (AI Assistant)",
  //   category: "Aviation",
  //   image: "https://placehold.co/600x400/1e3a5f/fff?text=Digi+Yatra",
  //   dark: true,
  //   href: "/case-studies/digi-yatra",
  // },
];

export default function CategoriesGrid() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-14 lg:px-20">
      {/* Section heading */}
      <h1 className="text-2xl sm:text-3xl font-normal text-gray-700 text-center mb-3 sm:mb-4">
        Our Success Stories
      </h1>
      <p className="text-base sm:text-lg text-gray-500 text-center mb-8 sm:mb-12">
        Driving Efficiency Through AI Automation
      </p>

      {/* 2-column grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-5xl mx-auto">
        {caseStudies.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="relative rounded-4xl overflow-hidden cursor-pointer group block"
            style={{ aspectRatio: "4/3" }}
          >
            {/* Card image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            {/* Card content */}
            <div className="absolute bottom-0 left-0 p-4 sm:p-5">
              <p className="text-white text-sm sm:text-base font-medium leading-snug mb-2">
                {item.title}
              </p>
              <span className="inline-block bg-white/15 backdrop-blur-sm text-white text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-white/20">
                {item.category}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
