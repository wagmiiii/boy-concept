"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Split the words of a heading into masked spans so each word can rise into view.
function splitWords(root: HTMLElement): HTMLElement[] {
  const words: HTMLElement[] = [];

  const walk = (el: Element) => {
    for (const node of Array.from(el.childNodes)) {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent ?? "";
        if (!text.trim()) continue;
        const frag = document.createDocumentFragment();
        for (const part of text.split(/(\s+)/)) {
          if (!part) continue;
          if (!part.trim()) {
            frag.appendChild(document.createTextNode(" "));
            continue;
          }
          const mask = document.createElement("span");
          mask.className = "word-mask";
          const inner = document.createElement("span");
          inner.className = "word-inner";
          inner.textContent = part;
          mask.appendChild(inner);
          frag.appendChild(mask);
          words.push(inner);
        }
        el.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const child = node as HTMLElement;
        if (child.tagName === "BR" || child.dataset.noSplit !== undefined) continue;
        walk(child);
      }
    }
  };

  walk(root);
  return words;
}

export default function ScrollFX() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Motion is on. If the visitor asks for reduced motion, nothing runs and all content stays visible.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero: lines rise when the loading screen lifts, then the small items fade up.
      const heroTl = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
      heroTl
        .from("[data-hero-line]", { yPercent: 115, duration: 1.25, stagger: 0.12 })
        .from(
          "[data-hero-fade]",
          { y: 24, opacity: 0, duration: 0.9, stagger: 0.09 },
          "-=0.7",
        );
      const loadedWin = window as Window & { __bcLoaded?: boolean };
      const playHero = () => heroTl.play();
      if (loadedWin.__bcLoaded) playHero();
      else window.addEventListener("bc:loaded", playHero, { once: true });

      // Hero drifts and fades as the next section comes up.
      gsap.to("[data-hero-bg]", {
        yPercent: 14,
        scale: 1.06,
        ease: "none",
        scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-content]", {
        y: -48,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
      });

      // Text: each word rises into its mask. "soft" is a lighter move for paragraphs and labels.
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const soft = el.dataset.split === "soft";
        const words = splitWords(el);
        if (!words.length) return;
        gsap.from(words, {
          yPercent: soft ? 105 : 115,
          duration: soft ? 0.7 : 1,
          ease: soft ? "power2.out" : "power4.out",
          stagger: soft ? 0.018 : 0.04,
          scrollTrigger: { trigger: el, start: soft ? "top 94%" : "top 88%", once: true },
        });
      });

      // Single elements fade up on enter.
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Direct children of a group fade up one after another.
      document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
        const kids = Array.from(group.children);
        if (!kids.length) return;
        gsap.from(kids, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: group, start: "top 88%", once: true },
        });
      });

      // Images move inside their frame while the frame scrolls past.
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const target = el.querySelector<HTMLElement>("[data-parallax-img]") ?? el;
        const speed = Number(el.dataset.parallax) || 8;
        gsap.fromTo(
          target,
          { yPercent: -speed, scale: 1.14 },
          {
            yPercent: speed,
            scale: 1.14,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Work wall: tiles rise in, and each still drifts at its own speed.
      document.querySelectorAll<HTMLElement>("[data-wall-tile]").forEach((tile, i) => {
        gsap.from(tile, {
          y: 64,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: tile, start: "top 92%", once: true },
        });
        const img = tile.querySelector<HTMLElement>("[data-wall-img]");
        if (!img) return;
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          img,
          { yPercent: -4 * dir },
          {
            yPercent: 4 * dir,
            ease: "none",
            scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      return () => {
        // always refresh after images load so positions are right
      };
    });

    // Desktop only: sticky card stacks. Each card shrinks a little as the next one covers it.
    mm.add(
      {
        motionOK: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 768px)",
      },
      (ctx) => {
        if (!ctx.conditions?.motionOK || !ctx.conditions?.desktop) return;

        document.querySelectorAll<HTMLElement>("[data-stack]").forEach((stack) => {
          const items = Array.from(
            stack.querySelectorAll<HTMLElement>(":scope > [data-stack-item]"),
          );
          items.forEach((item, i) => {
            const next = items[i + 1];
            const card = item.querySelector<HTMLElement>("[data-stack-card]");
            if (!card || !next) return;
            gsap.to(card, {
              scale: 0.93,
              ease: "none",
              transformOrigin: "50% 0%",
              scrollTrigger: {
                trigger: next,
                start: "top bottom",
                end: "top 30%",
                scrub: true,
              },
            });
          });
        });
      },
    );

    // Positions shift when images finish loading.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const timer = window.setTimeout(refresh, 700);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
