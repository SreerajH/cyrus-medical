import Reveal from "./Reveal";
import { clinic, fullAddress, waDefault, telLink } from "@/lib/clinic";

const access = [
  "Wheelchair-accessible entrance",
  "On-site parking",
  "Gender-neutral toilets",
  "LGBTQ+ friendly",
  "Debit cards · NFC / mobile pay",
];

export default function Visit() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="mx-auto max-w-content scroll-mt-24 px-5 py-12 sm:px-8 lg:py-16"
    >
      <Reveal>
        <p className="font-mono text-eyebrow uppercase text-green">Visit us</p>
        <h2
          id="visit-heading"
          className="mt-3 max-w-2xl font-display text-[1.8rem] font-700 leading-tight tracking-tight text-ink sm:text-[2.4rem]"
        >
          Drop by, or message ahead — we&apos;re easy to reach.
        </h2>
      </Reveal>

      <div className="mt-9 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        {/* details */}
        <Reveal>
          <div className="flex h-full flex-col rounded-card border border-line bg-cloud p-6 sm:p-8">
            <div>
              <h3 className="font-display text-[1.1rem] font-600 text-ink">
                Address
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink/70">
                {fullAddress}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-[1.1rem] font-600 text-ink">
                Hours
              </h3>
              <div className="mt-2 flex items-center justify-between rounded-xl border border-line bg-canvas px-4 py-3">
                <span className="font-mono text-[14px] text-ink/80">
                  Mon – Sat
                </span>
                <span className="font-mono text-[14px] font-700 text-ink">
                  8:00 AM – 10:00 PM
                </span>
              </div>
              <p className="mt-2 font-mono text-[12.5px] text-green">
                {clinic.hoursNote}
              </p>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {access.map((a) => (
                <li
                  key={a}
                  className="rounded-full border border-line bg-canvas px-3 py-1.5 text-[12.5px] font-500 text-ink/70"
                >
                  {a}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={telLink}
                className="inline-flex h-11 items-center rounded-full border border-line bg-canvas px-5 text-[14px] font-600 text-ink transition-colors hover:border-green hover:text-green"
              >
                Call {clinic.phoneDisplay}
              </a>
              <a
                href={waDefault}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-full bg-coral px-5 text-[14px] font-600 text-white shadow-coral transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Book on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        {/* map */}
        <Reveal delay={0.08}>
          <div className="h-full overflow-hidden rounded-card border border-line bg-cloud shadow-soft">
            <iframe
              title={`Map to ${clinic.name}`}
              src={clinic.mapsSrc}
              className="h-full min-h-[320px] w-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
