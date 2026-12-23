"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { films, categoryLabels, categoryOrder, type Category, type Film } from "@/data/portfolio";

// Mobile shows 3 films by default. Desktop shows 6 to fill the first two rows.
const MOBILE_INITIAL = 3;
const DESKTOP_INITIAL = 6;
const DESKTOP_QUERY = "(min-width: 768px)";

function formatDuration(s: number) {
  const m = Math.floor(s / 60);
  const r = Math.round(s % 60);
  return `${m}:${r.toString().padStart(2, "0")}`;
}

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FilmGrid() {
  const [active, setActive] = useState<Category | "all">("all");
  const [initial, setInitial] = useState(MOBILE_INITIAL);
  const [visible, setVisible] = useState(MOBILE_INITIAL);
  const [open, setOpen] = useState<Film | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Cards fade up as they enter. Runs again when the filter or count changes.
  // Only new cards animate, so the ones already on screen do not flash.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-film-card]:not([data-in])");
        if (!cards.length) return;
        const triggers = ScrollTrigger.batch(cards, {
          start: "top 94%",
          once: true,
          onEnter: (batch) => {
            // The batch can include cards that are already in (or mid-fade).
            // Animate only the cards that have not started yet.
            const fresh = batch.filter((el) => !el.hasAttribute("data-in"));
            if (!fresh.length) return;
            fresh.forEach((el) => el.setAttribute("data-in", ""));
            gsap.fromTo(
              fresh,
              { y: 46, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                stagger: 0.05,
                ease: "power3.out",
                overwrite: true,
              },
            );
          },
        });
        ScrollTrigger.refresh();
        return () => triggers.forEach((t) => t.kill());
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [active, visible] },
  );

  const cats = useMemo(
    () => categoryOrder.filter((c) => films.some((f) => f.category === c)),
    [],
  );
  const list = useMemo(
    () => (active === "all" ? films : films.filter((f) => f.category === active)),
    [active],
  );
  const shown = list.slice(0, visible);
  const hiddenCount = list.length - shown.length;

  // Pick the default count for the current screen size after mount.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const apply = () => {
      const n = mq.matches ? DESKTOP_INITIAL : MOBILE_INITIAL;
      setInitial(n);
      setVisible((v) => (v === MOBILE_INITIAL || v === DESKTOP_INITIAL ? n : v));
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const pick = (c: Category | "all") => {
    setActive(c);
    setVisible(initial);
  };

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
        <div>
          <p data-split="soft" className="eyebrow">
            02 — Selected films
          </p>
          <h2 data-split className="display mt-3 text-4xl md:text-6xl">
            The <span className="serif-accent font-normal text-accent">reel</span> room
          </h2>
        </div>

        <div data-reveal className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1 md:mt-12">
          <button
            type="button"
            onClick={() => pick("all")}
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
                onClick={() => pick(c)}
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

        <div
          className={`mt-8 columns-1 gap-3 sm:columns-2 lg:columns-3 [&>*]:mb-3 ${
            visible > initial ? "xl:columns-4" : "xl:columns-3"
          }`}
        >
          {shown.map((f) => (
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
              <div className="p-3 md:p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
                  {categoryLabels[f.category]}
                </p>
                <h3 className="mt-1.5 text-sm font-bold uppercase tracking-tight md:text-base">
                  {f.title}
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-muted md:mt-1.5 md:text-xs">
                  {f.client} · {f.year}
                </p>
              </div>
            </button>
          ))}
        </div>

        {(hiddenCount > 0 || visible > initial) && (
          <div className="mt-8 flex justify-center md:mt-10">
            <button
              type="button"
              onClick={() => setVisible((v) => (v < list.length ? list.length : initial))}
              aria-expanded={hiddenCount === 0 && visible > initial}
              className="border border-line px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors hover:border-white hover:bg-white hover:text-bg"
            >
              {hiddenCount > 0 ? `Show more films (+${hiddenCount})` : "Show less"}
            </button>
          </div>
        )}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 backdrop-blur-sm sm:p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          onClick={() => setOpen(null)}
        >
          <div
            className="relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden border border-line bg-bg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3 sm:px-5 sm:py-4">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
                  {categoryLabels[open.category]}
                </p>
                <h3 className="mt-1 truncate text-base font-bold uppercase tracking-tight sm:text-lg">
                  {open.title}
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-muted sm:text-xs">
                  {open.role} · {open.client} · {open.year} · {formatDuration(open.durationS)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="shrink-0 border border-line px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] hover:border-white"
              >
                Close
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center bg-black">
              <video
                key={open.id}
                src={open.video}
                poster={open.poster}
                controls
                autoPlay
                playsInline
                className={
                  open.orientation === "vertical"
                    ? "max-h-[76svh] w-auto max-w-full"
                    : "max-h-[76svh] w-full object-contain"
                }
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
