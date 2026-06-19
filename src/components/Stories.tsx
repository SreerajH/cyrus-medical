import Reveal from "./Reveal";
import { testimonials, clinic } from "@/lib/clinic";

export default function Stories() {
  return (
    <section
      aria-labelledby="stories-heading"
      className="mx-auto max-w-content px-5 py-12 sm:px-8 lg:py-16"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-eyebrow uppercase text-green">
              Patient stories
            </p>
            <h2
              id="stories-heading"
              className="mt-3 font-display text-[1.8rem] font-700 leading-tight tracking-tight text-ink sm:text-[2.4rem]"
            >
              What it&apos;s like to be cared for here.
            </h2>
          </div>
          <p className="font-mono text-[14px] text-ink/60">
            {clinic.rating} ★ · {clinic.reviewCount} Google reviews
          </p>
        </div>
      </Reveal>

      <div className="mt-9 grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 0.07}>
            <figure className="flex h-full flex-col rounded-card border border-line bg-cloud p-6">
              <div className="font-display text-2xl leading-none text-green-soft">
                &ldquo;
              </div>
              <blockquote className="mt-2 flex-1 text-[15.5px] leading-relaxed text-ink/80">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-canvas px-3 py-1 font-mono text-[11.5px] uppercase tracking-wide text-ink/55 ring-1 ring-line">
                <span className="text-coral">★</span> {t.name}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
