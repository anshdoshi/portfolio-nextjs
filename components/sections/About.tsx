import { experience, focusAreas, person } from "@/content/profile";
import { Chip, SectionHeading, delay } from "@/components/ui/primitives";
import SystemFlow from "@/components/visuals/SystemFlow";

export default function About() {
  const current = experience[0];
  return (
    <section id="profile" aria-labelledby="profile-title" className="border-t border-line py-24 sm:py-32">
      <div className="page-x">
        <SectionHeading
          id="profile-title"
          index="01"
          eyebrow="Profile"
          title={
            <>
              Full stack, with a bias for the parts that{" "}
              <span className="font-serif italic text-muted">have to be right</span>.
            </>
          }
          lede={person.summary}
        />

        <div className="mt-14 grid gap-10 md:grid-cols-12">
          {/* Info sidebar */}
          <div className="md:col-span-3" data-reveal="left">
            <dl className="space-y-6 text-sm">
              <div className="glass-panel p-5">
                <dt className="eyebrow mb-3">Currently</dt>
                <dd className="text-fg font-medium">
                  {current.role}
                  <br />
                  <span className="font-normal text-muted">{current.company}</span>
                </dd>
              </div>
              <div className="glass-panel p-5">
                <dt className="eyebrow mb-3">Based in</dt>
                <dd className="text-fg font-medium">
                  {person.location}
                  <br />
                  <span className="font-normal text-muted">{person.relocation}</span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Focus area cards — glassmorphism with accent bar */}
          <ul className="grid gap-4 sm:grid-cols-2 md:col-span-9">
            {focusAreas.map((area, i) => (
              <li
                key={area.key}
                data-reveal
                style={delay(i)}
                className="glass-panel spotlight group flex flex-col gap-5 p-6 sm:p-7"
              >
                {/* Animated accent bar */}
                <div
                  className="h-0.5 w-10 rounded-full bg-gradient-to-r from-signal to-signal-2 transition-all duration-500 ease-out-expo group-hover:w-16"
                  aria-hidden
                />
                <h3 className="text-xl font-semibold tracking-tight text-fg">{area.title}</h3>
                <p className="flex-1 text-[0.95rem] leading-relaxed text-muted">{area.body}</p>
                <div className="flex flex-wrap gap-1.5">
                  {area.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* System flow diagram */}
        <div className="mt-20 grid items-center gap-10 md:grid-cols-12 md:gap-10 lg:mt-28">
          <div className="md:col-span-5 lg:col-span-4 lg:col-start-4" data-reveal>
            <p className="eyebrow">What I own</p>
            <h3 className="mt-4 text-3xl font-medium tracking-tight text-fg sm:text-4xl">
              One request,{" "}
              <span className="font-serif italic text-muted">five systems</span> I built.
            </h3>
            <p className="mt-5 leading-relaxed text-muted">
              A dealer signs in with a mobile OTP, moves between products through single-use SSO
              handoff codes, is authorised by a fail-closed 7-role check, searches 300K+ profiles
              kept fresh by change-data-capture, and uses AI features that a human approves first.
            </p>
          </div>
          <div className="md:col-span-7 lg:col-span-5" data-reveal="right" style={delay(1)}>
            <SystemFlow />
          </div>
        </div>
      </div>
    </section>
  );
}
