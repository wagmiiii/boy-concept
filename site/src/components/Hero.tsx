"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  // The poster shows first. The video mounts only when motion is allowed and the
  // visitor is not on save-data or a slow (2G) connection.
  const [allowVideo, setAllowVideo] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    const slow = Boolean(conn?.saveData) || /(^|-)2g$/.test(conn?.effectiveType ?? "");
    if (reduce || slow) return;
    setAllowVideo(true);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !allowVideo) return;
    v.play().catch(() => {});
  }, [allowVideo]);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (v.paused) v.play().catch(() => {});
    setMuted(v.muted);
  };

  return (
    <section id="top" className="grain relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <div data-hero-bg className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={site.heroPoster}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {allowVideo && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={site.heroReel}
            poster={site.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/45 to-bg/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-transparent" />
      </div>

      <div
        data-hero-content
        className="relative z-10 mx-auto w-full max-w-[1500px] px-5 pb-10 pt-32 md:px-10 md:pb-14"
      >
        <div className="flex items-start justify-between gap-6">
          <p data-split="soft" className="eyebrow max-w-[10rem] leading-relaxed sm:max-w-[16rem]">
            Cinematographer &amp; Director
            <br />
            {site.location}
          </p>
          <button
            data-hero-fade
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            className="group flex shrink-0 items-center gap-2 whitespace-nowrap border border-line bg-bg/40 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-white backdrop-blur transition-colors hover:border-white"
          >
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                muted ? "bg-white/40" : "bg-accent"
              }`}
            />
            {muted ? "Sound off" : "Sound on"}
          </button>
        </div>

        <h1 className="display mt-6 text-[17.5vw] leading-[0.82] md:text-[13.2vw]">
          <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <span data-hero-line className="block will-change-transform">
              Boy
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
            <span data-hero-line className="block will-change-transform">
              <span className="serif-accent font-normal tracking-[-0.03em] text-accent">
                Concept
              </span>
            </span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-end md:justify-between">
          <p data-split="soft" className="max-w-md text-[15px] leading-relaxed text-white/75">
            Films, commercials and events, shot in Kano and across Nigeria. Selected work by{" "}
            {site.fullName}.
          </p>
          <div data-hero-fade className="flex flex-wrap items-center gap-3">
            <a
              href="#films"
              className="bg-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-bg transition-colors hover:bg-accent"
            >
              Watch selected films
            </a>
            <a
              href="#contact"
              className="border border-line px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
            >
              Start a project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
