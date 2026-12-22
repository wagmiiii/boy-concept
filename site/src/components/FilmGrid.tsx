"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { films, categoryLabels, categoryOrder, type Category, type Film } from "@/data/portfolio";

function formatDuration(s: number) {
  const m = Math.floor(s / 60);
  const r = Math.round(s % 60);
  return `${m}:${r.toString().padStart(2, "0")}`;
}

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FilmGrid() {
  const [active, setActive] = useState<Category | "all">("all");
  const [open, setOpen] = useState<Film | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Cards fade up as they enter. Runs again when the filter changes the list.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-film-card]");
        const triggers = ScrollTrigger.batch(cards, {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              y: 46,
              opacity: 0,
              duration: 0.75,
              stagger: 0.05,
              ease: "power3.out",
              overwrite: true,
            }),
        });
        ScrollTrigger.refresh();
        return () => triggers.forEach((t) => t.kill());
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [active] },
  );

  const cats = useMemo(
    () => categoryOrder.filter((c) => films.some((f) => f.category === c)),
    [],
  );
  const list = useMemo(
    () => (active === "all" ? films : films.filter((f) => f.category === active)),
    [active],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <section ref={sectionRef} id="films" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-split="soft" className="eyebrow">
              02 — Selected films
            </p>
            <h2 data-split className="display mt-3 text-4xl md:text-6xl">
              The <span className="serif-accent font-normal text-accent">reel</span> room
            </h2>
          </div>
          <p data-split="soft" className="max-w-sm text-sm leading-relaxed text-muted">
            {films.length} films across brand, festival, wedding, documentary, fashion and music.
            Tap a film to play.
          </p>
        </div>

        <div
          data-reveal
          className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1 md:mt-12"
        >
          <button
            type="button"
            onClick={() => setActive("all")}
            className={`whitespace-nowrap border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${
              active === "all"
                ? "border-white bg-white text-bg"
                : "border-line text-white/70 hover:border-white hover:text-white"
            }`}
          >
            All ({films.length})
          </button>
          {cats.map((c) => {
            const n = films.filter((f) => f.category === c).length;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={`whitespace-nowrap border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${
                  active === c
                    ? "border-white bg-white text-bg"
                    : "border-line text-white/70 hover:border-white hover:text-white"
                }`}
              >
                {categoryLabels[c]} ({n})
              </button>
            );
          })}
        </div>

        <div className="mt-8 columns-1 gap-3 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-3">
          {list.map((f) => (
            <button
              key={f.id}
              type="button"
              data-film-card
              onClick={() => setOpen(f)}
              className="group block w-full break-inside-avoid overflow-hidden bg-white/[0.04] text-left"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  f.orientation === "vertical" ? "aspect-[9/16]" : "aspect-video"
                }`}
              >
                <Image
                  src={f.poster}
                  alt={`${f.title} — still`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/25" />
                <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/40 text-[10px] backdrop-blur transition-colors group-hover:border-white group-hover:bg-white group-hover:text-bg">
                  ▶
                </span>
                <span className="absolute bottom-3 right-3 bg-black/55 px-2 py-1 text-[10px] tracking-wider backdrop-blur">
                  {formatDuration(f.durationS)}
                </span>
              </div>
              <div className="p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
                  {categoryLabels[f.category]}
                </p>
                <h3 className="mt-1.5 text-base font-bold uppercase tracking-tight">{f.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {f.role} · {f.client} · {f.year}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          onClick={() => setOpen(null)}
        >
          <div
            className="relative flex max-h-full w-full max-w-5xl flex-col overflow-hidden border border-line bg-bg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
                  {categoryLabels[open.category]}
                </p>
                <h3 className="mt-1 text-lg font-bold uppercase tracking-tight">{open.title}</h3>
                <p className="mt-1 text-xs text-muted">
                  {open.role} · {open.client} · {open.year} · {formatDuration(open.durationS)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="border border-line px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] hover:border-white"
              >
                Close
              </button>
            </div>
            <div className="flex max-h-[78svh] items-center justify-center bg-black">
              <video
                key={open.id}
                src={open.video}
                poster={open.poster}
                controls
                autoPlay
                playsInline
                className={
                  open.orientation === "vertical"
                    ? "max-h-[78svh] w-auto max-w-full"
                    : "max-h-[78svh] w-full object-contain"
                }
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
