import Image from "next/image";
import { site } from "@/data/site";

// Selected clients in one looping row. The list is drawn twice so the loop
// has no gap at the seam. The second copy is hidden from screen readers.
export default function ClientsMarquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-line py-6 md:py-8">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16"
          >
            {site.clients.map((c) => (
              <li key={c.name} className="flex h-10 shrink-0 items-center md:h-12">
                {c.logo ? (
                  <Image
                    src={c.logo}
                    alt={c.name}
                    width={c.w}
                    height={c.h}
                    className="h-7 w-auto opacity-80 transition-opacity hover:opacity-100 md:h-9"
                  />
                ) : (
                  <span className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white md:text-base">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
