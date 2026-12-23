"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useState } from "react";
import { films, categoryLabels } from "@/data/portfolio";

// Wall stills are full-size frames cut from the source videos (work/new/catalogue.json "wall").
const wallIds = ["02", "06", "01", "26", "08", "25", "09"];
const INITIAL = 3;

// Tile shapes. The first three fill clean rows on their own: 7+5, then 12.
const spans = [
  "col-span-12 md:col-span-7 aspect-[4/3] md:aspect-[16/10]",
  "col-span-6 md:col-span-5 aspect-[4/5] md:aspect-[4/3]",
  "col-span-6 md:col-span-12 aspect-[4/5] md:aspect-[21/9]",
  "col-span-12 md:col-span-6 aspect-[4/3] md:aspect-[16/10]",
];

export default function WorkWall() {
  const [showAll, setShowAll] = useState(false);
  const tiles = wallIds
    .map((id) => films.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const shown = showAll ? tiles : tiles.slice(0, INITIAL);
  const hiddenCount = tiles.length - INITIAL;

  // New tiles change the page height, so refresh the scroll triggers.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [showAll]);

  return (
    <section id="work" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div>
          <p data-split="soft" className="eyebrow">
            01 — Selected work
          </p>
          <h2 data-split className="display mt-3 text-4xl md:text-6xl">
            The <span className="serif-accent font-normal text-accent">wall</span>
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-12 gap-2 md:mt-12 md:gap-3">
          {shown.map((f, i) => {
            const span = spans[Math.min(i, spans.length - 1)];
            return (
              <a
                key={f.id}
                href="#films"
                data-wall-tile
                className={`group relative overflow-hidden bg-white/[0.04] ${span}`}
              >
                <div data-wall-img className="absolute -inset-y-[6%] inset-x-0">
                  <Image
                    src={`/media/work/wall-${f.id}.jpg`}
                    alt={`${f.title} — still`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    quality={85}
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/0 opacity-80 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 md:p-5">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-accent md:text-[10px]">
                      {categoryLabels[f.category]}
                    </p>
                    <p className="mt-1 text-sm font-bold uppercase tracking-tight md:text-lg">
                      {f.title}
                    </p>
                  </div>
                  <span className="hidden text-[11px] uppercase tracking-[0.16em] text-white/70 sm:inline">
                    {f.year}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {hiddenCount > 0 && (
          <div className="mt-8 flex justify-center md:mt-10">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="border border-line px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors hover:border-white hover:bg-white hover:text-bg"
            >
              {showAll ? "Show less" : `Show more work (+${hiddenCount})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
