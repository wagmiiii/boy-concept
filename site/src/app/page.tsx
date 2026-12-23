import Image from "next/image";
import BtsStrip from "@/components/BtsStrip";
import ClientsMarquee from "@/components/ClientsMarquee";
import FilmGrid from "@/components/FilmGrid";
import Hero from "@/components/Hero";
import HowWeWork from "@/components/HowWeWork";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import ScrollFX from "@/components/ScrollFX";
import WorkWall from "@/components/WorkWall";
import { site } from "@/data/site";

const waHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <ScrollFX />
      <main>
        <Hero />

        <section id="about" className="relative border-t border-line py-20 md:py-28">
          <div className="mx-auto grid max-w-[1500px] gap-10 px-5 md:grid-cols-12 md:gap-12 md:px-10">
            <div className="md:col-span-5">
              <div
                data-parallax="8"
                className="relative aspect-[4/5] w-full max-w-md overflow-hidden bg-white/[0.04]"
              >
                <Image
                  data-parallax-img
                  src={site.headshot}
                  alt={`${site.fullName} (Boy Concept)`}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  quality={90}
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center md:col-span-7">
              <p data-split="soft" className="eyebrow">
                Hey, just an intro
              </p>
              <h2 data-split className="display mt-3 text-4xl md:text-6xl">
                Emmanuel <span className="serif-accent font-normal text-accent">Feranmi</span>
                <br />
                Odeyale
              </h2>
              <div className="mt-7 max-w-xl space-y-4 text-[15px] leading-relaxed text-white/75">
                <p data-split="soft" className="text-lg leading-relaxed text-white md:text-xl">
                  {site.bio[0]}
                </p>
                {site.bio.slice(1).map((p) => (
                  <p key={p} data-split="soft">
                    {p}
                  </p>
                ))}
              </div>
              <p
                data-split="soft"
                className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-accent md:text-[11px] md:tracking-[0.18em]"
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                {site.availability}
              </p>
            </div>
          </div>

          {/* Career highlights from the CV. */}
          <dl
            data-stagger
            className="mx-auto mt-10 grid max-w-[1500px] grid-cols-3 gap-px border-y border-line bg-line px-5 md:mt-16 md:px-10"
          >
            {site.highlights.map((h) => (
              <div
                key={h.label}
                className="flex flex-col gap-1.5 bg-bg px-2 py-4 sm:flex-row sm:items-baseline sm:gap-4 md:px-6 md:py-8"
              >
                <dt className="sr-only">{h.label}</dt>
                <dd className="serif-accent text-3xl leading-none text-accent sm:text-5xl md:text-6xl">
                  {h.value}
                </dd>
                <dd className="max-w-[12rem] text-[9px] uppercase leading-snug tracking-[0.14em] text-white/70 sm:text-xs md:text-[13px]">
                  {h.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mx-auto mt-10 grid max-w-[1500px] gap-10 px-5 md:mt-14 md:grid-cols-12 md:gap-12 md:px-10">
            <div className="md:col-span-7">
              <p data-split="soft" className="eyebrow">
                Experience
              </p>
              <div className="mt-4 border-t border-line">
                {site.experience.map((e) => (
                  <div key={e.org} className="grid gap-1 border-b border-line py-5 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-5">
                      <h3 className="text-base font-bold uppercase tracking-tight">{e.org}</h3>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-accent">
                        {e.period}
                      </p>
                      <p className="mt-1 text-xs text-muted">{e.role}</p>
                    </div>
                    <p className="text-sm leading-relaxed text-white/70 sm:col-span-7">{e.note}</p>
                  </div>
                ))}
              </div>
              <p data-split="soft" className="mt-5 text-sm leading-relaxed text-white/70">
                <span className="eyebrow mr-2">Education</span>
                {site.education}
              </p>
            </div>
            <div className="md:col-span-5">
              <p data-split="soft" className="eyebrow">
                Services
              </p>
              <ul data-stagger className="mt-3 flex flex-wrap gap-2">
                {site.services.map((s) => (
                  <li
                    key={s}
                    className="border border-line px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-white/75"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-5 border-t border-line pt-5 sm:grid-cols-2">
                <div>
                  <p className="eyebrow">Software</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {site.software.join(" · ")}
                  </p>
                </div>
                <div>
                  <p className="eyebrow">Equipment</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {site.equipment.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 md:mt-12">
            <p data-split="soft" className="eyebrow mx-auto max-w-[1500px] border-t border-line px-5 pt-6 md:px-10">
              Selected clients
            </p>
            <div data-reveal className="mt-6">
              <ClientsMarquee />
            </div>
          </div>
        </section>

        <WorkWall />
        <FilmGrid />
        <BtsStrip />
        <HowWeWork />

        <section id="contact" className="relative border-t border-line py-20 md:py-28">
          <div className="mx-auto max-w-[1500px] px-5 md:px-10">
            <p data-split="soft" className="eyebrow">
              05 — Contact
            </p>
            <h2
              data-split
              className="display mt-4 text-[13vw] leading-[0.86] md:text-[8.5vw]"
            >
              Let&apos;s make
              <br />
              <span className="serif-accent font-normal text-accent">something</span> good.
            </h2>

            <div className="mt-12 grid gap-10 border-t border-line pt-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <div data-reveal className="flex flex-wrap items-center gap-3 md:mt-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-bg transition-colors hover:bg-accent"
                  >
                    WhatsApp {site.whatsapp}
                  </a>
                  <a
                    href={site.alphaMoviesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-line px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
                  >
                    Alpha Movies
                  </a>
                </div>
              </div>
              <dl data-stagger className="grid gap-6 sm:grid-cols-3 md:col-span-7">
                <div className="border-t border-line pt-4">
                  <dt className="eyebrow">Email</dt>
                  <dd className="mt-2 break-all text-base sm:text-lg">
                    {site.email.includes("@") ? (
                      <a
                        href={`mailto:${site.email}`}
                        className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                      >
                        {site.email}
                      </a>
                    ) : (
                      <span className="text-white/50">{site.email}</span>
                    )}
                  </dd>
                </div>
                <div className="border-t border-line pt-4">
                  <dt className="eyebrow">WhatsApp</dt>
                  <dd className="mt-2 text-lg">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whitespace-nowrap underline decoration-white/30 underline-offset-4 hover:decoration-white"
                    >
                      {site.whatsapp}
                    </a>
                  </dd>
                </div>
                <div className="border-t border-line pt-4">
                  <dt className="eyebrow">Instagram</dt>
                  <dd className="mt-2 space-y-1.5 text-lg">
                    {site.instagram.map((h) => (
                      <a
                        key={h.handle}
                        href={`https://www.instagram.com/${h.handle}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={h.note}
                        className="block underline decoration-white/30 underline-offset-4 hover:decoration-white"
                      >
                        @{h.handle}
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div
          data-reveal
          className="mx-auto flex max-w-[1500px] flex-col gap-2 px-5 py-6 text-[11px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between md:px-10"
        >
          <span>© 2026 Boy Concept · {site.fullName}</span>
          <span>Nigeria · Alpha Movies Ltd.</span>
        </div>
      </footer>
    </>
  );
}
