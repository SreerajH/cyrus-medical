import { clinic, fullAddress, telLink } from "@/lib/clinic";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-line bg-cloud/60">
      <div className="mx-auto max-w-content px-5 py-12 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-lg font-700 tracking-tight text-ink">
              Cyrus<span className="text-green"> Medical Centre</span>
            </p>
            <p className="mt-2 text-[14px] text-ink/60">{clinic.subline}</p>
          </div>

          <div>
            <h3 className="font-mono text-[12px] uppercase tracking-wide text-ink/45">
              Find us
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-ink/70">
              {fullAddress}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[12px] uppercase tracking-wide text-ink/45">
              Reach us
            </h3>
            <a
              href={telLink}
              className="mt-3 block font-mono text-[14px] text-ink/80 hover:text-green"
            >
              {clinic.phoneDisplay}
            </a>
            <p className="mt-1.5 font-mono text-[13px] text-ink/60">
              Mon–Sat · 8AM – 10PM
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[12px] uppercase tracking-wide text-ink/45">
              Everyone&apos;s welcome
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-ink/70">
              LGBTQ+ friendly · gender-neutral toilets · wheelchair-accessible
              entrance · on-site parking.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-ink/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {clinic.name}. All rights reserved.
          </p>
          <p className="font-mono text-[12px]">
            {clinic.doctor.name} · {clinic.doctor.quals}
          </p>
        </div>
      </div>
    </footer>
  );
}
