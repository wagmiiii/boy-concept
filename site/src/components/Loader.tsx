"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

const MIN_SHOW_MS = 600;
const MAX_WAIT_MS = 15000;

type BCWindow = Window & { __bcLoaded?: boolean };

function waitForImage(img: HTMLImageElement): Promise<void> {
  return new Promise((resolve) => {
    if (img.complete) {
      resolve();
      return;
    }
    const done = () => {
      img.removeEventListener("load", done);
      img.removeEventListener("error", done);
      resolve();
    };
    img.addEventListener("load", done);
    img.addEventListener("error", done);
    // Lazy images below the fold start loading now, while the loader is up.
    img.loading = "eager";
  });
}

function waitForElement<T extends Element>(selector: string, timeoutMs: number): Promise<T | null> {
  return new Promise((resolve) => {
    const existing = document.querySelector<T>(selector);
    if (existing) {
      resolve(existing);
      return;
    }
    const start = performance.now();
    const timer = window.setInterval(() => {
      const el = document.querySelector<T>(selector);
      if (el || performance.now() - start > timeoutMs) {
        window.clearInterval(timer);
        resolve(el);
      }
    }, 50);
  });
}

function waitForVideo(video: HTMLVideoElement): Promise<void> {
  return new Promise((resolve) => {
    if (video.readyState >= 3) {
      resolve();
      return;
    }
    const done = () => {
      video.removeEventListener("canplay", done);
      video.removeEventListener("error", done);
      resolve();
    };
    video.addEventListener("canplay", done);
    video.addEventListener("error", done);
  });
}

export default function Loader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const barWrapRef = useRef<HTMLDivElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    let rafId = 0;
    const timers: number[] = [];

    const restoreScroll = () => {
      root.style.overflow = prevOverflow;
    };

    const markLoaded = () => {
      const w = window as BCWindow;
      w.__bcLoaded = true;
      window.dispatchEvent(new Event("bc:loaded"));
    };

    // Everything the page shows: all images in main, the fonts, and the hero video.
    const waiters: Promise<void>[] = [];
    document.querySelectorAll<HTMLImageElement>("main img").forEach((img) => {
      waiters.push(waitForImage(img));
    });
    if (document.fonts?.ready) {
      waiters.push(document.fonts.ready.then(() => undefined));
    }
    waiters.push(
      waitForElement<HTMLVideoElement>("#top video", 1000).then((v) =>
        v ? waitForVideo(v) : undefined,
      ),
    );

    const total = Math.max(1, waiters.length);
    let settled = 0;
    waiters.forEach((p) =>
      p.then(
        () => {
          settled += 1;
          setProgress(Math.min(1, settled / total));
        },
        () => {
          settled += 1;
          setProgress(Math.min(1, settled / total));
        },
      ),
    );

    const start = performance.now();

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      timers.forEach((t) => window.clearTimeout(t));
      setProgress(1);

      const overlay = overlayRef.current;
      const bg = bgRef.current;
      const logo = logoRef.current;
      const bar = barWrapRef.current;
      const target = document.querySelector<HTMLElement>("[data-nav-logo]");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!overlay || !bg || !logo || !bar || !target || reduce) {
        markLoaded();
        restoreScroll();
        setHidden(true);
        return;
      }

      // Let the bar reach 100% for one frame, then morph the logo into the header logo.
      rafId = requestAnimationFrame(() => {
        markLoaded();
        const from = logo.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        const scale = to.width / from.width;
        target.style.opacity = "0";

        gsap
          .timeline({
            onComplete: () => {
              target.style.opacity = "";
              restoreScroll();
              setHidden(true);
            },
          })
          .to(bar, { autoAlpha: 0, y: 8, duration: 0.25, ease: "power2.in" }, 0)
          .to(logo, { x: dx, y: dy, scale, duration: 0.8, ease: "power3.inOut" }, 0.15)
          .to(bg, { autoAlpha: 0, duration: 0.6, ease: "power2.inOut" }, 0.15);
      });
    };

    timers.push(window.setTimeout(finish, MAX_WAIT_MS));
    Promise.all(waiters).then(() => {
      const rest = Math.max(0, MIN_SHOW_MS - (performance.now() - start));
      timers.push(window.setTimeout(finish, rest));
    });

    return () => {
      finishedRef.current = true;
      timers.forEach((t) => window.clearTimeout(t));
      if (rafId) cancelAnimationFrame(rafId);
      gsap.killTweensOf([
        overlayRef.current,
        bgRef.current,
        logoRef.current,
        barWrapRef.current,
      ]);
      restoreScroll();
      const navLogo = document.querySelector<HTMLElement>("[data-nav-logo]");
      if (navLogo) navLogo.style.opacity = "";
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={overlayRef}
      id="page-loader"
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex items-center justify-center"
    >
      <noscript>
        <style>{"#page-loader{display:none}"}</style>
      </noscript>
      <div ref={bgRef} className="absolute inset-0 bg-bg" />

      <div className="relative flex flex-col items-center">
        <div
          ref={logoRef}
          className="flex origin-center items-center gap-3.5 will-change-transform sm:gap-[22px]"
        >
          <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/25 bg-white/[0.06] sm:h-[70px] sm:w-[70px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.headshot}
              alt=""
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="flex items-baseline gap-2.5 whitespace-nowrap sm:gap-4">
            <span className="text-xl font-bold uppercase tracking-[0.18em] sm:text-[30px]">
              Boy Concept
            </span>
            <span className="text-[13px] font-medium uppercase tracking-[0.18em] text-muted sm:text-[20px]">
              NG
            </span>
          </span>
        </div>

        <div
          ref={barWrapRef}
          className="mt-7 h-[2px] w-44 overflow-hidden bg-white/10 sm:mt-8 sm:w-56"
        >
          <div
            ref={barFillRef}
            className="h-full bg-accent transition-[width] duration-300 ease-out"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
