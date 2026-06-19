"use client";

import { motion, useReducedMotion } from "framer-motion";
import { clinic, waDefault, telLink, trustChips } from "@/lib/clinic";

export default function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: 0.05 },
    },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      {/* soft daylight wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 80% at 85% -10%, rgba(191,231,218,0.55) 0%, rgba(252,253,251,0) 55%), radial-gradient(90% 70% at 0% 0%, rgba(46,109,180,0.10) 0%, rgba(252,253,251,0) 50%)",
        }}
      />

      <div className="mx-auto grid max-w-content items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="font-mono text-eyebrow uppercase text-green"
          >
            Choolaimedu · Chennai · Open till 10 pm
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-4 font-display text-[2.1rem] font-700 leading-[1.08] tracking-tight text-ink sm:text-[2.75rem] lg:text-[3.25rem]"
          >
            One clinic for the whole family —{" "}
            <span className="text-green">medicine, surgery, skin,</span> and labs
            under one roof.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70"
          >
            Led by {clinic.doctor.name} ({clinic.doctor.quals}). A warm,
            modern multi-speciality clinic in Choolaimedu —{" "}
            <span className="font-600 text-ink">
              {clinic.rating}★ from {clinic.reviewCount} Google reviews
            </span>
            , fair ₹{clinic.consultFee} consults, and an in-house lab.
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap gap-3">
            <a
              href={waDefault}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-full bg-coral px-6 text-[15px] font-600 text-white shadow-coral transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Book on WhatsApp
            </a>
            <a
              href={telLink}
              className="inline-flex h-12 items-center rounded-full border border-line bg-canvas px-6 text-[15px] font-600 text-ink transition-colors hover:border-green hover:text-green"
            >
              Call · <span className="ml-1 font-mono">₹{clinic.consultFee}</span>{" "}
              consult
            </a>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-8 flex flex-wrap gap-2.5"
            aria-label="Why patients trust us"
          >
            {trustChips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-line bg-cloud px-3.5 py-1.5 text-[13px] font-500 text-ink/75"
              >
                {chip}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Supporting visual */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[24px] border border-line bg-cloud shadow-lift">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/reception.svg"
              alt="The bright, welcoming reception at Cyrus Medical Centre"
              className="aspect-[4/5] w-full object-cover"
              loading="eager"
            />
          </div>

          {/* floating fee badge */}
          <div className="absolute -bottom-4 -left-3 rounded-2xl border border-line bg-canvas px-4 py-3 shadow-lift sm:-left-5">
            <p className="font-mono text-[12px] uppercase tracking-wide text-ink/50">
              Consult from
            </p>
            <p className="font-mono text-2xl font-700 text-coral">
              ₹{clinic.consultFee}
            </p>
          </div>

          {/* floating hours badge */}
          <div className="absolute -right-2 top-5 rounded-2xl border border-line bg-canvas px-4 py-2.5 shadow-lift sm:-right-4">
            <p className="font-mono text-[12px] font-700 text-green">
              8AM – 10PM
            </p>
            <p className="text-[12px] text-ink/55">Mon – Sat</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
