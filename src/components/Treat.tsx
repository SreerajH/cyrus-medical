"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { clusters, finderPills } from "@/lib/clinic";
import { clusterIcons } from "./ClusterIcons";

export default function Treat() {
  const reduce = useReducedMotion();
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  const goTo = (id: string) => {
    const el = cardRefs.current[id];
    if (!el) return;
    el.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
    // retrigger the highlight animation reliably
    el.classList.remove("cluster-highlight");
    // force reflow so the animation can replay
    void el.offsetWidth;
    el.classList.add("cluster-highlight");
  };

  return (
    <>
      {/* ── Finder (signature) ───────────────────────────────── */}
      <section
        id="finder"
        aria-labelledby="finder-heading"
        className="mx-auto max-w-content px-5 py-12 sm:px-8"
      >
        <div className="rounded-[24px] border border-line bg-cloud px-5 py-8 sm:px-9 sm:py-10">
          <h2
            id="finder-heading"
            className="font-display text-[1.6rem] font-700 tracking-tight text-ink sm:text-[2rem]"
          >
            What can we help with today?
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] text-ink/65">
            Tap what brings you in — we&apos;ll take you straight to the right
            care.
          </p>

          <div className="no-scrollbar -mx-1 mt-6 flex gap-2.5 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible">
            {finderPills.map((pill) => (
              <motion.button
                key={pill.label}
                type="button"
                onClick={() => goTo(pill.target)}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className="shrink-0 rounded-full border border-line bg-canvas px-4 py-2.5 text-[14px] font-600 text-ink/80 transition-colors hover:border-green hover:bg-green-soft/40 hover:text-green"
              >
                {pill.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ── What we treat (5 cluster cards) ──────────────────── */}
      <section
        id="treat"
        aria-labelledby="treat-heading"
        className="mx-auto max-w-content scroll-mt-24 px-5 py-12 sm:px-8 lg:py-16"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-eyebrow uppercase text-green">
            What we treat
          </p>
          <h2
            id="treat-heading"
            className="mt-3 font-display text-[1.8rem] font-700 leading-tight tracking-tight text-ink sm:text-[2.4rem]"
          >
            We do a lot — organised so you don&apos;t have to guess.
          </h2>
          <p className="mt-3 text-[16px] text-ink/65">
            Five clear areas of care. Most of what people come in for sits in one
            of these.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clusters.map((cluster, i) => {
            const Icon = clusterIcons[cluster.id];
            const isSky = cluster.accent === "sky";
            return (
              <motion.article
                key={cluster.id}
                ref={(el) => {
                  cardRefs.current[cluster.id] = el;
                }}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: reduce ? 0 : (i % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex scroll-mt-28 flex-col rounded-card border border-line bg-canvas p-6 shadow-soft transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                    isSky
                      ? "bg-sky/10 text-sky"
                      : "bg-green-soft/60 text-green"
                  }`}
                >
                  <Icon />
                </span>

                <h3 className="mt-4 font-display text-[1.2rem] font-600 tracking-tight text-ink">
                  {cluster.name}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink/65">
                  {cluster.blurb}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {cluster.items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-full px-3 py-1 text-[12.5px] font-500 ${
                        isSky
                          ? "bg-sky/8 text-sky/90 ring-1 ring-sky/15"
                          : "bg-cloud text-ink/70 ring-1 ring-line"
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </section>
    </>
  );
}
