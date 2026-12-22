import Image from "next/image";
import BehindTheScenes from "@/components/BehindTheScenes";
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
                className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-accent"
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                {site.availability}
              </p>
              <dl
                data-stagger
                className="mt-9 grid max-w-xl grid-cols-2 gap-6 border-t border-line pt-6 text-sm sm:grid-cols-3"
              >
                <div>
                  <dt className="eyebrow">Based in</dt>
                  <dd className="mt-2">{site.location}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Studio</dt>
                  <dd className="mt-2">{site.company}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Craft</dt>
                  <dd className="mt-2">Cinematography, Direction</dd>
                </div>
              </dl>
              <div className="mt-7 max-w-xl">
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
              </div>
            </div>
          </div>
        </section>

        <WorkWall />
        <FilmGrid />
        <BehindTheScenes />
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
                <p
                  data-split="soft"
                  className="max-w-sm text-[15px] leading-relaxed text-white/70"
                >
                  For commercials, documentaries, weddings and film work, send a note with the project,
                  the place and the dates.
                </p>
                <div data-reveal className="mt-7 flex flex-wrap items-center gap-3">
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
                <p data-split="soft" className="mt-5 text-[13px] leading-relaxed text-white/55">
                  For bookings, visit Alpha Movies.
                </p>
              </div>
              <dl data-stagger className="grid gap-6 sm:grid-cols-3 md:col-span-7">
                <div className="border-t border-line pt-4">
                  <dt className="eyebrow">Email</dt>
                  <dd className="mt-2 text-lg">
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
          <span>Kano, Nigeria · Alpha Movies Ltd.</span>
        </div>
      </footer>
    </>
  );
}
