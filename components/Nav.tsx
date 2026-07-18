"use client";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#schematic", label: "Schematic" },
  { href: "#comparison", label: "Comparison" },
  { href: "#freakonomics", label: "Freakonomics" },
  { href: "#scenarios", label: "Over time" },
  { href: "#methodology", label: "Methodology" },
  { href: "#sources", label: "Sources" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#05070d]/90 backdrop-blur-md border-cyan-500/20 shadow-[0_1px_0_rgba(34,211,238,0.1)]"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 h-14 flex items-center justify-between">
        <a href="#top" className="font-bold text-sm sm:text-base text-white flex items-center gap-2">
          <span className="rack-dot text-cyan-400" aria-hidden="true" />
          <span className="mono-readout">DATA_CENTER_WATER</span>
          <span className="hidden sm:inline text-slate-500 font-normal">· instrument panel</span>
        </a>
        <div className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition active:scale-[0.97]"
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-md active:scale-[0.97] transition text-white"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#05070d] border-t border-cyan-500/20 px-4 py-3 space-y-1">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 rounded-md text-sm font-medium text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-300"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
