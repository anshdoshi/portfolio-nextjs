import { experience } from "@/content/profile";
import { Chip, SectionHeading, delay } from "@/components/ui/primitives";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line py-24 sm:py-32">
      <div className="page-x">
        <SectionHeading
          id="experience-title"
          index="04"
          eyebrow="Experience"
          title={
            <>
              4.5 years, three teams,{" "}
              <span className="font-serif italic text-muted">one direction</span>: deeper into the
              stack.
            </>
          }
        />

        {/* Timeline */}
        <div className="relative mt-16 md:ml-[25%] md:pl-6">
          {/* Vertical rail */}
          <div
            className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-signal/60 via-signal/20 to-transparent md:left-2.5"
            aria-hidden
          />

          <ol className="space-y-10">
            {experience.map((job, i) => (
              <li key={job.company} className="relative pl-8 sm:pl-12">
                {/* Glowing timeline dot */}
                <span
                  aria-hidden
                  className="ring-pulse absolute left-0 top-[1.6rem] h-3 w-3 -translate-x-1/2 rounded-full border-2 border-signal bg-ink md:left-2.5"
                />

                {/* Job card */}
                <div
                  data-reveal
                  style={delay(i, 80)}
                  className="timeline-card overflow-hidden p-5 sm:p-7"
                >
                  {/* Header row */}
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold tracking-tight text-fg">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted">
                        {job.company}
                        <span className="mx-1.5 text-faint" aria-hidden>
                          ·
                        </span>
                        {job.location}
                      </p>
                    </div>
                    <span className="shrink-0 self-start rounded-full border border-signal/25 bg-signal/10 px-3 py-1 font-mono text-[0.7rem] text-signal">
                      {job.start} — {job.end}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="mt-4 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
                    {job.summary}
                  </p>

                  {/* Expandable detail */}
                  <details className="group mt-5 max-w-3xl">
                    <summary className="inline-flex min-h-[40px] cursor-pointer list-none items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg [&::-webkit-details-marker]:hidden">
                      <span
                        className="inline-block transition-transform duration-300 group-open:rotate-45"
                        aria-hidden
                      >
                        +
                      </span>
                      <span className="group-open:hidden">
                        Show {job.bullets.length} highlights
                      </span>
                      <span className="hidden group-open:inline">Hide highlights</span>
                    </summary>
                    <ul className="mt-4 space-y-3">
                      {job.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex gap-3 text-[0.95rem] leading-relaxed text-fg/85"
                        >
                          <span
                            className="mt-[0.7em] h-px w-3 shrink-0 bg-signal/70"
                            aria-hidden
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </details>

                  {/* Stack chips */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {job.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
