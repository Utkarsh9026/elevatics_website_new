"use client";
import { useEffect, useRef } from "react";

const text = "Whether it's computer vision, robotics, or seamless connectivity, In collaboration with our partners we delivers end-to-end hardware tailored to your business needs.";

export default function VisionText() {
  const containerRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const words = el.querySelectorAll<HTMLSpanElement>(".vision-word");
          words.forEach((word, i) => {
            setTimeout(() => {
              word.style.opacity = "1";
              word.style.transform = "translateY(0)";
              word.style.filter = "blur(0px)";
            }, i * 180);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <p
      ref={containerRef}
      className="text-white font-normal italic text-xl sm:text-2xl md:text-3xl lg:text-4xl max-w-3xl leading-snug pl-15"
    >
      {words.map((word, i) => (
        <span
          key={i}
          className="vision-word inline-block mr-[0.3em]"
          style={{
            opacity: 0,
            transform: "translateY(12px)",
            filter: "blur(4px)",
            transition: "opacity 1.2s ease, transform 1.2s ease, filter 1.2s ease",
          }}
        >
          {word}
        </span>
      ))}
    </p>
  );
}
