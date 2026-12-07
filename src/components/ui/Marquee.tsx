/** Banda tipográfica en movimiento continuo (decorativa, oculta a lectores de pantalla). */
export function Marquee({ items }: { items: string[] }) {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {items.concat(items).map((item, i) => (
        <span key={i} className="flex items-center gap-10">
          <span className={i % 2 ? 'font-serif italic' : 'text-outline font-sans font-semibold uppercase tracking-[-0.04em]'}>{item}</span>
          <span className="h-2 w-2 rotate-45 bg-[image:var(--grad-brand)]" />
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line py-6 text-[clamp(2.2rem,6vw,5.4rem)] leading-none">
      <div className="animate-marquee flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
