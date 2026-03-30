type CardProps = {
  title: string;
  description: string;
};

export default function Card({ title, description }: CardProps) {
  return (
    <div className="bg-[#F1F1F3] rounded-xl px-8 py-10 text-center">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        {title}
      </h3>
      <p className="text-gray-700 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
