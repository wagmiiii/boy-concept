import { site } from "@/data/site";

// Services in one looping row. The list is drawn twice so the loop has no gap.
// The second copy is hidden from screen readers.
export default function ServicesMarquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-line py-5 md:py-7">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-6 pr-6 md:gap-10 md:pr-10"
          >
            {site.services.map((s) => (
              <li key={s} className="flex shrink-0 items-center gap-6 md:gap-10">
                <span className="display whitespace-nowrap text-lg text-white/80 md:text-2xl">
                  {s}
                </span>
                <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
