import { FiArrowUpRight } from "react-icons/fi";
import { clientWork, experience } from "@/content/profile";
import { SectionHeading, delay } from "@/components/ui/primitives";
import BrowserFrame from "@/components/visuals/BrowserFrame";

const companies = ["N2N Solutions", "Excellent Web World"] as const;

export default function ClientWork() {
  return (
    <section aria-labelledby="client-work-title" className="border-t border-line py-24 sm:py-28">
      <div className="page-x">
        <SectionHeading
          id="client-work-title"
          index="08"
          eyebrow="Earlier Work"
          title={
            <>
              Before Autoverse:{" "}
              <span className="font-serif italic text-muted">React for client platforms</span>.
            </>
          }
          lede="Production sites and apps I worked on at N2N Solutions and Excellent Web World — where I first learned to ship."
        />

        {companies.map((company) => {
          const job = experience.find((e) => e.company === company);
          const projects = clientWork.filter((p) => p.company === company);
          return (
            <div key={company} className="mt-20">
              {/* Company header */}
              <div data-reveal className="mb-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-line" aria-hidden />
                <div className="glass-panel px-5 py-2.5">
                  <h3 className="text-sm font-semibold tracking-tight text-fg">{company}</h3>
                  {job ? (
                    <p className="mt-0.5 font-mono text-[0.65rem] text-faint">
                      {job.role} · {job.start.split(" ")[1]}–{job.end.split(" ")[1]}
                    </p>
                  ) : null}
                </div>
                <div className="h-px flex-1 bg-line" aria-hidden />
              </div>

              <ul className="grid gap-6 sm:grid-cols-2 lg:gap-8">
                {projects.map((p, i) => {
                  const inner = (
                    <>
                      {/* Browser frame with glow on hover */}
                      <div className="overflow-hidden rounded-xl border border-line transition-all duration-500 group-hover:border-signal/30 group-hover:shadow-[0_0_40px_-10px_rgb(var(--signal)/0.2)]">
                        <BrowserFrame
                          src={p.image}
                          alt={p.imageAlt}
                          url={p.displayUrl}
                          sizes="(min-width: 1024px) 420px, (min-width: 640px) 45vw, 100vw"
                        />
                      </div>

                      {/* Info row */}
                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h4 className="text-lg font-semibold tracking-tight text-fg transition-colors duration-300 group-hover:text-signal">
                            {p.name}
                          </h4>
                          <p className="mt-0.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-faint">
                            {p.category}
                          </p>
                        </div>
                        {p.url ? (
                          <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition-all duration-300 group-hover:border-signal/60 group-hover:bg-signal/10 group-hover:text-signal">
                            <FiArrowUpRight aria-hidden className="h-4 w-4" />
                          </span>
                        ) : (
                          <span className="mt-1 shrink-0 rounded-full border border-line px-2 py-0.5 font-mono text-[0.65rem] text-faint">
                            offline
                          </span>
                        )}
                      </div>
                      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.description}</p>
                    </>
                  );

                  return (
                    <li key={p.name} data-reveal style={delay(i)}>
                      {p.url ? (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block rounded-2xl p-1 transition-all duration-300 hover:bg-surface/40"
                        >
                          {inner}
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : (
                        <div className="group rounded-2xl p-1">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
