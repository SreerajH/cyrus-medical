import Reveal from "./Reveal";
import { clinic } from "@/lib/clinic";

export default function Doctor() {
  return (
    <section
      id="doctor"
      aria-labelledby="doctor-heading"
      className="scroll-mt-24 bg-cloud/60"
    >
      <div className="mx-auto grid max-w-content items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:py-20">
        <Reveal>
          <div className="relative mx-auto max-w-sm">
            <div className="overflow-hidden rounded-[24px] border border-line bg-canvas shadow-lift">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/dr-rufus.svg"
                alt={`${clinic.doctor.name}, lead surgeon at Cyrus Medical Centre`}
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 left-4 rounded-2xl border border-line bg-canvas px-4 py-2.5 shadow-lift">
              <p className="font-mono text-[12px] font-700 text-green">
                {clinic.doctor.experience}
              </p>
              <p className="text-[12px] text-ink/55">caring for patients</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <p className="font-mono text-eyebrow uppercase text-green">
              Meet your doctor
            </p>
            <h2
              id="doctor-heading"
              className="mt-3 font-display text-[1.9rem] font-700 leading-tight tracking-tight text-ink sm:text-[2.5rem]"
            >
              {clinic.doctor.name}
            </h2>
            <p className="mt-2 font-mono text-[14px] text-ink/60">
              {clinic.doctor.quals}
            </p>

            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-ink/75">
              A general surgeon with {clinic.doctor.experience} of practice,
              Dr. Rufus is known for taking the time to explain things plainly
              and for staying calm and approachable when it matters most — the
              kind of doctor you actually feel comfortable asking questions.
            </p>

            <blockquote className="mt-7 rounded-card border-l-4 border-green bg-canvas p-5 text-[16px] italic leading-relaxed text-ink/80 shadow-soft">
              &ldquo;He explained everything clearly and never made us feel
              rushed — even when we came in worried and in a hurry.&rdquo;
              <cite className="mt-2 block font-mono text-[12px] not-italic uppercase tracking-wide text-ink/45">
                Paraphrased from Google reviews
              </cite>
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
