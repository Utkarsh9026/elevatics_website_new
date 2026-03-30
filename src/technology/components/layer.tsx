interface CardItem {
  title: string;
  items: string[];
}

interface LayerProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  cards: CardItem[];
  color?: 'green' | 'pink' | 'blue';
}

export default function Layer({ id, title, subtitle, description, cards, color }: LayerProps) {
  const colorMap = {
    green: "border-green-400 bg-green-50",
    pink: "border-pink-400 bg-pink-50",
    blue: "border-blue-400 bg-blue-50",
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">{id}: {title}</h2>
          <p className="font-medium text-gray-600">{subtitle}</p>
          <p className="max-w-3xl mx-auto text-gray-600">{description}</p>
        </div>

        <div className={`rounded-2xl border p-8 ${color ? colorMap[color] : ''}`}>
          <div className="grid md:grid-cols-3 gap-6">
            {cards.map((card, i) => (
              <div
                key={i}
                className="rounded-xl bg-white p-5 shadow-sm"
              >
                <h3 className="font-semibold mb-3">{card.title}</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {card.items.map((item, j) => (
                    <li key={j}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
