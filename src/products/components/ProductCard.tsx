import Image from "next/image";

type ProductCardProps = {
  title: string;
  description: string;
  points?: string[];
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
};

export default function ProductCard({
  title,
  description,
  points,
  imageSrc,
  imageAlt,
  reverse = false,
}: ProductCardProps) {
  return (
    <div
      className={`mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Image */}
      <div
        className={`rounded-2xl overflow-hidden ${
          reverse ? "md:order-2" : ""
        }`}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={600}
          height={450}
          className="w-full h-[450px] object-cover"
        />
      </div>

      {/* Text */}
      <div className={`${reverse ? "md:order-1" : ""}`}>
        <h3 className="text-3xl font-semibold mb-6">
          {title}
        </h3>

        <p className="text-gray-700 mb-6 leading-relaxed">
          {description}
        </p>

        {points && points.length > 0 && (
          <ul className="space-y-3 text-gray-700 list-disc list-inside">
            {points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
