type ColumnItem = {
  title: string;
  description: string;
};

type Column = {
  heading: string;
  items: ColumnItem[];
};

type LayerTheme = "green" | "pink" | "blue";

type LayerCardProps = {
  layerTag: string;
  title: string;
  subtitle: string;
  description: string;
  columns: Column[];
  theme?: LayerTheme;
};

const themeStyles = {
  green: {
    border: "border-green-500",
    bg: "bg-[#f3f8ef]",
    badge: "bg-green-600",
    iconBg: "bg-green-200",
  },
  pink: {
    border: "border-pink-500",
    bg: "bg-[#fff1f6]",
    badge: "bg-pink-500",
    iconBg: "bg-pink-200",
  },
  blue: {
    border: "border-blue-500",
    bg: "bg-[#eef4ff]",
    badge: "bg-blue-600",
    iconBg: "bg-blue-200",
  },
};


export default function LayerCard({
  layerTag,
  title,
  subtitle,
  description,
  columns,
  theme = "green",
}: LayerCardProps) {
  const styles = themeStyles[theme];

  return (
    <section className="w-full px-6 py-20">
      <div
        className={`max-w-6xl mx-auto rounded-2xl border-2 ${styles.border} ${styles.bg} p-10`}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${styles.iconBg}`}
            >
              <div className="h-5 w-5 rounded border-2 border-current" />
            </div>

            <div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="italic text-gray-600">{subtitle}</p>
            </div>
          </div>

          <span
            className={`rounded-full px-4 py-1 text-sm font-medium text-white ${styles.badge}`}
          >
            {layerTag}
          </span>
        </div>

        {/* Description */}
        <p className="mb-10 max-w-4xl text-gray-700">
          {description}
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((column) => (
            <div
              key={column.heading}
              className="rounded-xl border bg-white p-6 shadow-sm"
            >
              <h4 className="mb-4 text-lg font-semibold">
                {column.heading}
              </h4>

              <ul className="space-y-3">
                {column.items.map((item) => (
                  <li key={item.title}>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-gray-600">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
