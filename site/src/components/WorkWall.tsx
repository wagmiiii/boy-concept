import Image from "next/image";
import { films, categoryLabels } from "@/data/portfolio";

const wallIds = ["10", "33", "45", "27", "36", "61", "42"];

export default function WorkWall() {
  const tiles = wallIds
    .map((id) => films.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <section id="work" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-split="soft" className="eyebrow">
              01 — Selected work
            </p>
            <h2 data-split className="display mt-3 text-4xl md:text-6xl">
              The <span className="serif-accent font-normal text-accent">wall</span>
            </h2>
          </div>
          <p data-split="soft" className="max-w-sm text-sm leading-relaxed text-muted">
            Stills from brand films, festival nights, weddings and documentaries. Every frame was
            shot, directed or edited by Boy Concept.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-2 md:mt-14 md:gap-3">
          {tiles.map((f, i) => {
            const span =
              i === 0
                ? "col-span-12 md:col-span-7 aspect-[4/3] md:aspect-[16/10]"
                : i === 1
                  ? "col-span-12 md:col-span-5 aspect-[4/3]"
                  : i === 2
                    ? "col-span-6 md:col-span-5 aspect-[4/5] md:aspect-[4/3]"
                    : i === 3
                      ? "col-span-6 md:col-span-7 aspect-[4/5] md:aspect-[16/10]"
                      : i === 4
                        ? "col-span-12 md:col-span-4 aspect-[16/10]"
                        : i === 5
                          ? "col-span-12 md:col-span-4 aspect-[16/10]"
                          : "col-span-12 md:col-span-4 aspect-[16/10]";
            return (
              <a
                key={f.id}
                href="#films"
                data-wall-tile
                className={`group relative overflow-hidden bg-white/[0.04] ${span}`}
              >
                <div data-wall-img className="absolute -inset-y-[6%] inset-x-0">
                  <Image
                    src={f.poster}
                    alt={`${f.title} — still`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/0 opacity-80 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
                      {categoryLabels[f.category]}
                    </p>
                    <p className="mt-1 text-base font-bold uppercase tracking-tight md:text-lg">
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
      </div>
    </section>
  );
}
