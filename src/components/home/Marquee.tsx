const words = [
  "New Season Arrivals",
  "Worldwide Shipping",
  "Considered Craft",
  "Limited Runs",
  "Made to Move",
];

export default function Marquee() {
  const items = [...words, ...words];
  return (
    <div className="pause-on-hover overflow-hidden border-y border-line bg-paper-warm py-5">
      <div className="flex w-max animate-marquee gap-10">
        {items.map((word, i) => (
          <span
            key={i}
            className="flex items-center gap-4 font-display text-2xl italic text-ink-soft md:text-3xl"
          >
            {word}
            <span className="text-clay">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
