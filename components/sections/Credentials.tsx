import { FiAward, FiBook } from "react-icons/fi";
import { certifications, education } from "@/content/profile";
import { ExternalLink, SectionHeading, delay } from "@/components/ui/primitives";

export default function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-title" className="border-t border-line py-24 sm:py-32">
      <div className="page-x">
        <SectionHeading
          id="credentials-title"
          index="06"
          eyebrow="Credentials"
          title={
            <>
              Education &amp; certifications,{" "}
              <span className="font-serif italic text-muted">on record</span>.
            </>
          }
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Education card */}
          <div
            data-reveal
            className="cred-card group relative flex flex-col overflow-hidden p-6 backdrop-blur-sm sm:p-7"
          >
            {/* Shimmer line */}
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/0 to-transparent transition-all duration-700 group-hover:via-signal/60"
              aria-hidden
            />
            {/* Icon */}
            <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ink transition-all duration-300 group-hover:border-signal/40 group-hover:bg-signal/10 group-hover:text-signal">
              <FiBook aria-hidden className="h-4 w-4" />
            </span>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-signal">
              Education
            </p>
            <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-fg">
              {education.degree}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {education.school}
              <br />
              {education.location}
            </p>
            <p className="mt-auto pt-6 font-mono text-xs text-faint">{education.year}</p>
          </div>

          {/* Certification cards */}
          {certifications.map((c, i) => (
            <div
              key={c.name}
              data-reveal
              style={delay(i + 1)}
              className="cred-card group relative flex flex-col overflow-hidden p-6 backdrop-blur-sm sm:p-7"
            >
              {/* Shimmer line */}
              <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/0 to-transparent transition-all duration-700 group-hover:via-signal/60"
                aria-hidden
              />
              {/* Icon */}
              <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ink transition-all duration-300 group-hover:border-signal/40 group-hover:bg-signal/10 group-hover:text-signal">
                <FiAward aria-hidden className="h-4 w-4" />
              </span>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-signal">
                Certification
              </p>
              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-fg">
                {c.name}
              </h3>
              <p className="mt-2 text-sm text-muted">{c.issuer}</p>
              <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                <span className="font-mono text-xs text-faint">{c.date}</span>
                <ExternalLink href={c.url}>View certificate</ExternalLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
