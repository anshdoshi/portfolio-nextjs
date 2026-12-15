import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { person, site, stats } from "@/content/profile";
import { ButtonLink } from "@/components/ui/primitives";
import TerminalCard from "@/components/visuals/TerminalCard";
import CountUp from "@/components/ui/CountUp";

const headline: { text: string; accent?: boolean }[][] = [
  [{ text: "I" }, { text: "build" }, { text: "the" }, { text: "systems" }],
  [{ text: "products" }, { text: "trust.", accent: true }],
];

export default function Hero() {
  let w = 0;
  return (
    <section
      id="about-me"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-0 pt-[calc(var(--nav-h)+3.5rem)] sm:pt-[calc(var(--nav-h)+5rem)]"
    >
      {/* Backgrounds */}
      <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="hero-mesh -z-10" aria-hidden />

      {/* Ambient orbs */}
      <div
        className="animate-float pointer-events-none absolute -top-40 right-[-8%] -z-10 h-[700px] w-[700px] rounded-full bg-signal/[0.09] blur-[150px]"
        aria-hidden
      />
      <div
        className="animate-float-alt pointer-events-none absolute bottom-[-5%] left-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-signal-2/[0.07] blur-[120px]"
        aria-hidden
      />
      <div
        className="animate-float pointer-events-none absolute top-[35%] left-[42%] -z-10 h-[280px] w-[280px] rounded-full bg-signal/[0.04] blur-[90px]"
        aria-hidden
        style={{ animationDelay: "-6s" }}
      />

      <div className="page-x">
        {/* Status badge */}
        <div className="fade-in flex" style={{ ["--d" as string]: "0ms" }}>
          <span className="status-badge">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal animate-pulse-dot" aria-hidden />
            Available · Open to opportunities
          </span>
        </div>

        {/* Main grid */}
        <div className="mt-8 grid items-center gap-14 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p
              className="eyebrow fade-in flex flex-wrap items-center gap-x-3 gap-y-2"
              style={{ ["--d" as string]: "80ms" }}
            >
              <span className="text-accent-gradient text-[0.82rem] font-semibold tracking-[0.22em]">
                {person.name}
              </span>
              <span className="h-px w-8 bg-signal/40" aria-hidden />
              <span className="text-fg/80 tracking-[0.18em]">{person.subtitle}</span>
            </p>

            <h1 id="hero-title" className="word-rise mt-6 text-display-xl font-medium text-fg">
              {headline.map((line, li) => (
                <span key={li} className="block">
                  {line.map((word) => {
                    const d = 120 + w++ * 70;
                    return (
                      <span key={word.text} className="mr-[0.22em] last:mr-0">
                        <span
                          style={{ ["--d" as string]: `${d}ms` }}
                          className={
                            word.accent
                              ? "text-accent-gradient font-serif font-normal italic"
                              : undefined
                          }
                        >
                          {word.text}
                        </span>
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <p
              className="fade-in mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
              style={{ ["--d" as string]: "650ms" }}
            >
              <span className="text-accent-gradient font-semibold">{person.heroLedeAccent}</span>
              {person.heroLede}
            </p>

            <div
              className="fade-in mt-9 flex flex-wrap items-center gap-3"
              style={{ ["--d" as string]: "780ms" }}
            >
              <ButtonLink href="#projects" icon={<FiArrowDown aria-hidden />}>
                See selected work
              </ButtonLink>
              <ButtonLink
                href={site.resumeDownload}
                download="Ansh_Doshi_Resume.pdf"
                variant="ghost"
                icon={<FiArrowUpRight aria-hidden />}
              >
                Resume (PDF)
              </ButtonLink>
              <a
                href={`mailto:${person.email}`}
                className="inline-flex min-h-[44px] items-center px-2 text-sm text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg hover:decoration-signal"
              >
                {person.email}
              </a>
            </div>
          </div>

          <div className="fade-in lg:col-span-5" style={{ ["--d" as string]: "300ms" }}>
            <TerminalCard />
          </div>
        </div>

        {/* Stats strip */}
        <div
          className="fade-in mt-14 pb-16 sm:mt-16 sm:pb-20"
          style={{ ["--d" as string]: "950ms" }}
        >
          <div className="glow-divider mb-10" aria-hidden />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 sm:gap-x-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <dd className="stat-value text-fg">
                  <CountUp value={s.value} />
                </dd>
                <dt className="text-xs leading-snug text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
