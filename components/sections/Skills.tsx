import { skills } from "@/content/profile";
import { Chip, SectionHeading, delay } from "@/components/ui/primitives";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line py-24 sm:py-32">
      <div className="page-x">
        <SectionHeading
          id="skills-title"
          index="05"
          eyebrow="Skills"
          title={
            <>
              The toolkit, <span className="font-serif italic text-muted">grouped by the job it does</span>.
            </>
          }
        />

        <dl className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skills.map((g, i) => (
            <div
              key={g.group}
              data-reveal
              style={delay(i, 60)}
              className="skill-card group flex flex-col gap-4 p-5 sm:p-6"
            >
              <dt className="flex items-center gap-2.5">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal transition-all duration-300 group-hover:shadow-[0_0_6px_2px_rgb(var(--signal)/0.5)]"
                  aria-hidden
                />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted transition-colors duration-300 group-hover:text-signal">
                  {g.group}
                </span>
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
