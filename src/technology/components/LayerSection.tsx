import Image from "next/image";

type LayerSectionProps = {
  layerTitle: string;
  layerSubtitle: string;
  description: string;
};

export default function LayerSection({
  layerTitle,
  layerSubtitle,
  description,
}: LayerSectionProps) {
  return (
    <section className="w-full bg-white py-24 px-6">
      {/* Text */}
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          {layerTitle}
        </h2>

        <h3 className="text-xl md:text-2xl font-medium mb-6">
          {layerSubtitle}
        </h3>

        <p className="text-lg text-gray-700 leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
