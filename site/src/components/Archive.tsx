import { archive, categoryLabels } from "@/data/portfolio";

export default function Archive() {
  return (
    <section id="archive" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">03 — Archive</p>
            <h2 className="display mt-3 text-4xl md:text-6xl">
              More <span className="serif-accent font-normal text-accent">work</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {archive.length} additional projects, listed as text only. Full versions are available on
            request.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto md:mt-12">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/25 text-[10px] uppercase tracking-[0.2em] text-muted">
                <th className="w-10 py-3 pr-4 font-normal">#</th>
                <th className="py-3 pr-4 font-normal">Title</th>
                <th className="py-3 pr-4 font-normal">Role</th>
                <th className="py-3 pr-4 font-normal">Client</th>
                <th className="w-16 py-3 pr-4 font-normal">Year</th>
                <th className="py-3 font-normal">Category</th>
              </tr>
            </thead>
            <tbody>
              {archive.map((a, i) => (
                <tr
                  key={a.id}
                  className="border-b border-line text-sm transition-colors hover:bg-white/[0.03]"
                >
                  <td className="py-3.5 pr-4 text-[11px] tabular-nums text-white/35">
                    {(i + 1).toString().padStart(2, "0")}
                  </td>
                  <td className="py-3.5 pr-4 font-medium text-white/90">{a.title}</td>
                  <td className="py-3.5 pr-4 text-white/55">{a.role}</td>
                  <td className="py-3.5 pr-4 text-white/55">{a.client}</td>
                  <td className="py-3.5 pr-4 tabular-nums text-white/55">{a.year}</td>
                  <td className="py-3.5 text-[11px] uppercase tracking-[0.14em] text-white/45">
                    {categoryLabels[a.category]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
