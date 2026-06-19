"use client";

import { useEffect, useState } from "react";
import { waDefault } from "@/lib/clinic";

const links = [
  { label: "What we treat", href: "#treat" },
  { label: "Doctor", href: "#doctor" },
  { label: "Visit", href: "#visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
        scrolled
          ? "bg-canvas/90 shadow-soft backdrop-blur-md"
          : "bg-canvas/70 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-content items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-lg font-700 tracking-tight text-ink"
        >
          Cyrus<span className="text-green"> Medical Centre</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-500 text-ink/70 transition-colors hover:text-green"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={waDefault}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center rounded-full bg-coral px-5 text-[14px] font-600 text-white shadow-coral transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
        >
          Book on WhatsApp
        </a>
      </nav>
    </header>
  );
}
