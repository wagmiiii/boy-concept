const steps = [
  {
    n: "01",
    title: "Discovery",
    text: "We talk about your goal, your audience and the story you want to tell. You get a clear scope, price and timeline before we start.",
  },
  {
    n: "02",
    title: "Upload",
    text: "You send your footage and files through a folder link. I go through the material and tell you if anything is missing.",
  },
  {
    n: "03",
    title: "Edit",
    text: "I pick the best takes, build the story and cut the pace. Sound, colour and titles come together here.",
    accent: true,
  },
  {
    n: "04",
    title: "Review",
    text: "You watch the first cut and send your notes in one list. I make the changes and send the next cut.",
  },
  {
    n: "05",
    title: "Delivery",
    text: "You get the final files in the sizes and formats you need, ready for the web, TV or social.",
  },
];

export default function HowWeWork() {
  return (
    <section id="process" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-split="soft" className="eyebrow">
              04 — How we&apos;ll work together
            </p>
            <h2 data-split className="display mt-3 max-w-2xl text-4xl md:text-6xl">
              Five steps from idea to{" "}
              <span className="serif-accent font-normal text-accent">final cut</span>
            </h2>
          </div>
          <p data-split="soft" className="max-w-sm text-sm leading-relaxed text-muted">
            A simple path. You always know what happens next, what I need from you, and when the
            work lands.
          </p>
        </div>
      </div>

      {/* Mobile: horizontal swipe. Desktop: sticky cards that stack as you scroll. */}
      <div
        data-stack
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-auto md:mt-14 md:block md:max-w-[1500px] md:overflow-visible md:px-10 md:pb-0"
      >
        {steps.map((s, i) => (
          <div
            key={s.n}
            data-stack-item
            className="w-[78vw] max-w-[320px] shrink-0 snap-start md:sticky md:mx-auto md:mb-[10vh] md:w-auto md:max-w-[1040px] md:shrink md:last:mb-0"
            style={{ top: `calc(11vh + ${i * 18}px)`, zIndex: i + 1 }}
          >
            <article
              data-stack-card
              className={`flex min-h-[300px] flex-col justify-between border p-6 md:min-h-[56vh] md:p-10 ${
                s.accent
                  ? "border-accent bg-accent text-bg"
                  : "border-line bg-[#0d0d10] text-white"
              }`}
            >
              <div className="flex items-start justify-between">
                <p
                  data-split="soft"
                  className={`text-[11px] uppercase tracking-[0.2em] ${
                    s.accent ? "text-bg/60" : "text-muted"
                  }`}
                >
                  Step {s.n}
                </p>
                <span
                  aria-hidden="true"
                  className={`serif-accent text-5xl leading-none md:text-7xl ${
                    s.accent ? "text-bg/80" : "text-accent"
                  }`}
                >
                  {s.n}
                </span>
              </div>
              <div>
                <h3 data-split className="display text-3xl md:text-5xl">
                  {s.title}
                </h3>
                <p
                  data-split="soft"
                  className={`mt-4 max-w-md text-sm leading-relaxed md:mt-5 md:text-base ${
                    s.accent ? "text-bg/80" : "text-white/70"
                  }`}
                >
                  {s.text}
                </p>
              </div>
            </article>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-2 max-w-[1500px] px-5 md:hidden">
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted">Swipe to see all steps →</p>
      </div>
    </section>
  );
}
