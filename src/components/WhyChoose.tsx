import Reveal from "./Reveal";
import { valueTiles } from "@/lib/clinic";

export default function WhyChoose() {
  return (
    <section
      aria-labelledby="why-heading"
      className="mx-auto max-w-content px-5 py-12 sm:px-8 lg:py-16"
    >
      <Reveal>
        <p className="font-mono text-eyebrow uppercase text-green">
          Why patients choose Cyrus
        </p>
        <h2
          id="why-heading"
          className="mt-3 max-w-2xl font-display text-[1.8rem] font-700 leading-tight tracking-tight text-ink sm:text-[2.4rem]"
        >
          Fair, open, inclusive — and everything under one roof.
        </h2>
      </Reveal>

      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {valueTiles.map((tile, i) => (
          <Reveal key={tile.title} delay={i * 0.06}>
            <div className="flex h-full flex-col rounded-card border border-line bg-cloud p-6">
              <p className="font-mono text-2xl font-700 text-green">
                {tile.stat}
              </p>
              <h3 className="mt-3 font-display text-[1.1rem] font-600 tracking-tight text-ink">
                {tile.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/65">
                {tile.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
