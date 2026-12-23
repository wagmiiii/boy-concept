"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#films", label: "Films" },
  { href: "#bts", label: "On set" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu: lock the page, close on Escape, and close when the view goes back to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          solid || open ? "border-b border-line bg-bg/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-10">
          <a href="#top" data-nav-logo onClick={close} className="flex items-center gap-2.5">
            <span className="relative block h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/20 bg-white/[0.06]">
              <Image
                src={site.headshot}
                alt={`${site.fullName} (Boy Concept)`}
                fill
                sizes="64px"
                quality={90}
                className="object-cover object-top"
              />
            </span>
            <span className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="text-sm font-bold uppercase tracking-[0.18em]">
                Boy Concept
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                NG
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-7 text-[12px] uppercase tracking-[0.14em] md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="whitespace-nowrap text-muted transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="border border-line px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-white hover:bg-white hover:text-bg"
              >
                Start a project
              </a>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex h-10 w-10 items-center justify-center border border-line transition-colors hover:border-white md:hidden"
          >
            <span
              className={`absolute h-px w-4 bg-white transition-transform duration-300 ${
                open ? "rotate-45" : "-translate-y-[3px]"
              }`}
            />
            <span
              className={`absolute h-px w-4 bg-white transition-transform duration-300 ${
                open ? "-rotate-45" : "translate-y-[3px]"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile menu: full-screen panel below the header. */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-30 bg-bg px-5 pb-8 pt-24 transition-[opacity,visibility] duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col border-t border-line">
          {links.map((l, i) => (
            <li key={l.href} className="border-b border-line">
              <a
                href={l.href}
                onClick={close}
                tabIndex={open ? 0 : -1}
                className={`flex items-baseline gap-4 py-4 transition-[opacity,transform] duration-500 ease-out ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
              >
                <span className="text-[10px] tracking-[0.2em] text-accent">
                  0{i + 1}
                </span>
                <span className="display text-4xl">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
