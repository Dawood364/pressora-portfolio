const words = ['Shopify Development', 'WordPress', 'MERN Applications', 'Meta Ads', 'Ad Creatives', 'Video Ads', 'UI/UX Design', 'Optimization'];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-line bg-ink-2 py-6" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-3xl font-medium text-cream/80 md:text-5xl">
            {w}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
