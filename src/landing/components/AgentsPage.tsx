"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";

function ResumeScroll() {
  return (
    <div className="overflow-hidden w-full h-[140px] sm:h-[175px] md:h-[210px]">
      <div
        style={{
          display: "flex",
          gap: "16px",
          animation: "scrollLeft 22s linear infinite",
          width: "max-content",
        }}
      >
        <img src="/images/hr_dashboard.png" alt="HR Dashboard" className="h-[140px] sm:h-[175px] md:h-[210px] w-auto flex-shrink-0 rounded-xl" />
        <img src="/images/hr_dashboard.png" alt="HR Dashboard" className="h-[140px] sm:h-[175px] md:h-[210px] w-auto flex-shrink-0 rounded-xl" />
      </div>
      <style>{`
        @keyframes scrollLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

const AgentsPage = () => {
  const [offset, setOffset] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const containerRef = useRef<HTMLDivElement>(null);
  const GAP = 24;

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        const w = containerRef.current.offsetWidth;
        const vw = window.innerWidth;
        let count = 3;
        if (vw < 640) count = 1;
        else if (vw < 1024) count = 2;
        setVisibleCount(count);
        setCardWidth((w - GAP * (count - 1)) / count);
        setOffset((o) => Math.min(o, Math.max(0, 4 - count)));
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const prev = () => setOffset((o) => Math.max(0, o - 1));
  const next = () => setOffset((o) => Math.min(4 - visibleCount, o + 1));

  // Card data
  const cards = [
    {
      id: 1,
      title: "Nova",
      description: "An AI powered Voice Agent for vehicles that understands context, not just commands, enabling hands-free search, communication, transactions, and smarter driving.",
      image: "/images/nova_img.png",
      textColor: "text-white",
      descriptionColor: "text-gray-300"
    },
    {
      id: 2,
      title: "iResearcher",
      description: "An AI research agent that gathers, analyzes, and synthesizes vast data into clear, actionable insights, enabling faster, smarter decision-making in seconds.",
      image: "/images/iresearcher_agent.png",
      textColor: "text-black",
      descriptionColor: "text-black"
    },
    {
      id: 3,
      title: "Resume Dashboard",
      description: "An AI agent that accelerates recruitment by intelligently shortlisting resumes based on specific hiring requirements—helping recruiters identify the right candidates faster and more efficiently.",
      image: "/images/hr_dashboard.png",
      textColor: "text-white",
      descriptionColor: "text-gray-300"
    },
    {
      id: 4,
      title: "Lead Generation",
      description: "An AI-powered lead generation agent that finds, qualifies, and prepares outreach, delivering enriched prospects and tailored email pitches in one seamless flow.",
      image: "/images/lead generation.png",
      textColor: "text-black",
      descriptionColor: "text-gray-700"
    }
  ];

  return (
    <section className="py-12 sm:py-20 md:py-24 lg:py-30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-5xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-black mb-3 sm:mb-4 md:mb-5 transition-all duration-500 reveal-up">
            The AI Agents
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-[21px] text-gray-800 transition-all duration-500 reveal-up delay-200 px-2 sm:px-0">
            AI agents are redefining the future of workflow automation.
            We build intelligent agents that connects people and systems,
            automates task flows, and prompts human input only when
            it matters ensuring every project runs flawlessly, from start to finish.
          </p>
        </div>
        {/* Peek carousel */}
        <div className="mt-8 sm:mt-14 md:mt-19 reveal-up delay-300 relative">
          {/* Track wrapper — ref here for measurement, no max-w so it fills container */}
          <div ref={containerRef}>
            {/* Sliding track */}
            <div
              style={{
                display: "flex",
                gap: `${GAP}px`,
                transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
                transform: `translateX(-${offset * (cardWidth + GAP)}px)`,
              }}
            >
              {cards.map((card) => {
                const cardStyle: React.CSSProperties = {
                  width: cardWidth > 0 ? `${cardWidth}px` : "100%",
                  minWidth: cardWidth > 0 ? `${cardWidth}px` : "100%",
                  flexShrink: 0,
                };
                if (card.id === 3) return (
                  <div key={card.id} style={cardStyle} className="relative rounded-2xl overflow-hidden h-[300px] sm:h-[350px] md:h-[480px] bg-[#0A003B] flex flex-col justify-between pt-4 px-4 sm:pt-5 sm:px-5 md:pt-6 md:px-6 pb-0">
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium text-white mb-2">{card.title}</h3>
                      <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{card.description}</p>
                    </div>
                    <div className="-mx-4 sm:-mx-5 md:-mx-6 flex-1 flex items-end mb-0 pt-23">
                      <ResumeScroll />
                    </div>
                  </div>
                );
                if (card.id === 2) return (
                  <div key={card.id} style={cardStyle} className="relative rounded-2xl overflow-hidden h-[300px] sm:h-[350px] md:h-[480px] bg-gray-100 flex flex-col justify-between p-4 sm:p-5 md:p-6">
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium text-black mb-2">{card.title}</h3>
                      <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{card.description}</p>
                    </div>
                    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm px-4 py-3">
                      <p className="text-sm text-gray-400 mb-3">Search with Elevatics AI</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-gray-400">
                          <div className="flex items-center gap-1 text-xs">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 002.828 2.828L18 9.828A4 4 0 0012.343 4.17L5.757 10.757a6 6 0 008.485 8.485L21 12.5" />
                            </svg>
                            <span>Attach</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
                            </svg>
                            <span>Voice Message</span>
                          </div>
                        </div>
                        <button className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                );
                if (card.id === 4) return (
                  <div key={card.id} style={cardStyle} className="relative rounded-2xl overflow-hidden h-[300px] sm:h-[350px] md:h-[480px] bg-white border border-gray-100 shadow-sm flex flex-col pt-4 px-4 sm:pt-5 sm:px-5 md:pt-6 md:px-6 pb-0">
                    <div className="mb-3">
                      <h3 className="text-lg sm:text-xl font-semibold text-black mb-2">{card.title}</h3>
                      <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{card.description}</p>
                    </div>
                    <div className="flex-1 relative -mx-4 sm:-mx-5 md:-mx-6 overflow-hidden">
                      <Image src={card.image} alt={card.title} fill className="object-cover object-bottom" />
                    </div>
                  </div>
                );
                return (
                  <div key={card.id} style={cardStyle} className="relative rounded-2xl overflow-hidden h-[300px] sm:h-[350px] md:h-[480px]">
                    <div className="absolute inset-0 z-0">
                      <Image src={card.image} alt={card.title} fill className="object-cover" />
                    </div>
                    <div className="absolute inset-0 z-10" />
                    <div className="absolute inset-0 p-4 sm:p-5 md:p-6 flex text-white flex-col justify-start z-20">
                      <h3 className="text-lg sm:text-xl text-white font-medium mb-2">{card.title}</h3>
                      <p className="text-sm sm:text-base text-white opacity-80">{card.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>{/* end sliding track */}
          </div>{/* end containerRef */}

          {/* Arrows — absolute on outer relative div, sitting over the peeking card area */}
          {offset > 0 && (
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          {offset < cards.length - visibleCount && (
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>{/* end outer relative */}
      </div>
    </section>
  );
};

export default AgentsPage;
