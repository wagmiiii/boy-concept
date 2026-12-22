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

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? "bg-bg/85 backdrop-blur-md border-b border-line" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" data-nav-logo className="flex items-center gap-2.5">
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
        <ul className="flex items-center gap-4 text-[12px] uppercase tracking-[0.14em] sm:gap-5 md:gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hidden whitespace-nowrap text-muted transition-colors hover:text-white sm:inline"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="border border-line px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-white hover:bg-white hover:text-bg sm:hidden"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
