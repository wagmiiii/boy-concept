import Image from "next/image";
import { site } from "@/data/site";

const steps = [
  { n: "01", title: "Set up", text: "Lights, backdrop, and cameras go in place first." },
  { n: "02", title: "Frame and light", text: "Check the shot on the monitor. Shape the light. Fix the frame." },
  { n: "03", title: "Shoot", text: "Direct the cast, get the take, then move to the next shot." },
];

export default function BehindTheScenes() {
  return (
    <section id="bts" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-split="soft" className="eyebrow">
              03 — Behind the scenes
            </p>
            <h2 data-split className="display mt-3 max-w-2xl text-4xl md:text-6xl">
              What goes on during the{" "}
              <span className="serif-accent font-normal text-accent">work</span>
            </h2>
          </div>
          <p data-split="soft" className="max-w-sm text-sm leading-relaxed text-muted">
            Photos from the set. A film starts before the edit: set up the frame, shape the light,
            check the shot, then shoot.
          </p>
        </div>

        <ol
          data-stagger
          className="mt-10 grid gap-px border-y border-line bg-line sm:grid-cols-3 md:mt-14"
        >
          {steps.map((s) => (
            <li key={s.n} className="bg-bg px-5 py-6 md:px-6">
              <p className="eyebrow text-accent">{s.n}</p>
              <h3 className="mt-2 text-base font-bold uppercase tracking-tight">{s.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>

        <div
          data-stagger
          className="mt-10 grid grid-cols-2 items-end gap-2 md:mt-14 md:grid-cols-12 md:gap-3"
        >
          {site.btsPhotos.map((p, i) => {
            const span =
              i === 0
                ? "col-span-2 aspect-[3/4] md:col-span-4"
                : "col-span-1 aspect-[9/16] md:col-span-2";
            return (
              <figure
                key={p.src}
                className={`group relative overflow-hidden bg-white/[0.04] ${span}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-accent">{p.tag}</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/85 md:text-[13px]">
                    {p.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
