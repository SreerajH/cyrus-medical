import Reveal from "./Reveal";
import { clinic, waDefault, telLink } from "@/lib/clinic";

export default function BookBand() {
  return (
    <section
      aria-labelledby="book-heading"
      className="mx-auto max-w-content px-5 py-12 sm:px-8 lg:py-16"
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-[28px] bg-coral px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(80% 120% at 100% 0%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 55%)",
            }}
          />
          <h2
            id="book-heading"
            className="relative font-display text-[1.9rem] font-700 leading-tight tracking-tight text-white sm:text-[2.5rem]"
          >
            Walk in or message us — we&apos;ll confirm your slot.
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-[16px] text-white/90">
            No forms, no waiting on hold. Tap to book on WhatsApp, or call the
            clinic directly for a ₹{clinic.consultFee} consult.
          </p>

          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={waDefault}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-full bg-ink px-7 text-[15px] font-600 text-white transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Book on WhatsApp
            </a>
            <a
              href={telLink}
              className="inline-flex h-12 items-center rounded-full bg-white px-7 text-[15px] font-600 text-coral transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Call {clinic.phoneDisplay}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
