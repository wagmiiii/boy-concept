"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { btsClips } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  { n: "01", title: "Set up" },
  { n: "02", title: "Frame and light" },
  { n: "03", title: "Shoot" },
];

export default function BtsStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Play a clip only while it is on screen. Saves battery and data.
  useEffect(() => {
    const vids = Array.from(
      sectionRef.current?.querySelectorAll<HTMLVideoElement>("video") ?? [],
    );
    if (!vids.length) return;
    if (!("IntersectionObserver" in window)) {
      vids.forEach((v) => v.play().catch(() => {}));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        });
      },
      { rootMargin: "10% 10%", threshold: 0.15 },
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  // Desktop with motion on: the page pins and vertical scroll moves the strip sideways.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motionOK: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 768px)",
        },
        (ctx) => {
          if (!ctx.conditions?.motionOK || !ctx.conditions?.desktop) return;
          const section = sectionRef.current;
          const viewport = viewportRef.current;
          const track = trackRef.current;
          if (!section || !viewport || !track) return;

          const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
          if (distance() <= 0) return;

          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => "+=" + distance(),
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
                }
              },
            },
          });
        },
      );
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="bts"
      className="relative flex flex-col justify-center overflow-hidden border-t border-line py-16 md:h-[100svh] md:py-0"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 md:px-10">
        <div>
          <p data-split="soft" className="eyebrow">
            03 — Behind the scenes
          </p>
          <h2 data-split className="display mt-3 max-w-2xl text-3xl md:text-4xl lg:text-5xl">
            What goes on during the{" "}
            <span className="serif-accent font-normal text-accent">work</span>
          </h2>
        </div>

        <ol
          data-stagger
          className="mt-6 grid grid-cols-3 gap-px border-y border-line bg-line md:mt-7"
        >
          {steps.map((s) => (
            <li key={s.n} className="flex items-baseline gap-2 bg-bg px-3 py-3 md:gap-4 md:px-5 md:py-3.5">
              <p className="eyebrow shrink-0 text-accent">{s.n}</p>
              <h3 className="text-[11px] font-bold uppercase tracking-tight md:text-sm">
                {s.title}
              </h3>
            </li>
          ))}
        </ol>
      </div>

      {/* Mobile: native swipe. Desktop: pinned strip moved by vertical scroll. */}
      <div
        ref={viewportRef}
        className="no-scrollbar mt-5 w-full overflow-x-auto md:mt-6 md:overflow-hidden"
      >
        <div
          ref={trackRef}
          data-bts-track
          className="flex w-max snap-x snap-mandatory items-start gap-3 px-5 pb-1 will-change-transform md:snap-none md:gap-4 md:px-10 md:pb-0"
        >
          {btsClips.map((c, i) => (
            <figure
              key={c.slug}
              data-bts-item
              className="w-[64vw] max-w-[240px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <div className="relative aspect-[9/16] max-h-[52svh] w-full overflow-hidden bg-white/[0.04] md:max-h-none md:h-[42vh] md:w-auto lg:h-[46vh]">
                <video
                  className="h-full w-full object-cover"
                  src={c.video}
                  poster={c.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={c.caption}
                />
                <span className="absolute left-3 top-3 bg-black/55 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-accent backdrop-blur">
                  {c.tag}
                </span>
                <span className="absolute bottom-3 right-3 bg-black/55 px-2 py-1 text-[10px] tracking-[0.16em] text-white/85 backdrop-blur">
                  {String(i + 1).padStart(2, "0")} / {String(btsClips.length).padStart(2, "0")}
                </span>
              </div>
            </figure>
          ))}
        </div>
      </div>

      {/* Progress bar: desktop only (mobile has native scroll). */}
      <div className="mx-auto mt-4 hidden w-full max-w-[1500px] items-center px-10 md:flex">
        <div className="h-px flex-1 overflow-hidden bg-line">
          <div
            ref={progressRef}
            className="h-full origin-left scale-x-0 bg-accent"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}
