import Image from "next/image";
import { useState, useEffect } from "react";

type Props = {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
};

export default function IndustryCard({
  title,
  description,
  image,
  reverse = false,
}: Props) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    // Set a small delay to ensure the animation doesn't happen immediately on page load
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`grid gap-10 items-center md:grid-cols-2 reveal-section ${isVisible ? 'visible' : ''} ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className={`${reverse ? "md:order-2" : ""} transition-all duration-500 ease-out ${reverse ? 'hover:translate-x-2' : 'hover:translate-x-[-8px]'}`}>
        <h3 className="text-6xl md:text-2xl lg:text-3xl font-bold mb-4 transition-colors duration-300 hover:text-gray-800">
          {title}
        </h3>
        <p className="text-gray-600 text-lg md:text-xl lg:text-2xl leading-relaxed transition-all duration-300 hover:text-gray-800">
          {description}
        </p>
      </div>

      <div className={`${reverse ? "md:order-1" : ""} img-hover-zoom rounded-2xl overflow-hidden transition-all duration-500`}>
        <Image
          src={image}
          alt={title}
          width={691.38}
          height={531.43}
          className={`rounded-2xl w-full h-auto object-cover transition-all duration-700 img-blur-in ${isLoaded ? 'loaded' : ''}`}
          onLoad={() => setIsLoaded(true)}
          loading="eager"
        />
      </div>
    </div>
  );
}
