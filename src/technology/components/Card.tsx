type CardProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
};

export default function Card({
  title,
  description,
  icon,
  iconBg,
}: CardProps) {
  return (
    <div className="rounded-2xl border bg-white p-10 text-center shadow-sm">
      <div
        className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full ${iconBg}`}
      >
        {icon}
      </div>

      <h3 className="mb-4 text-xl font-semibold text-gray-900">
        {title}
      </h3>

      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
