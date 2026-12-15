import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { person, site } from "@/content/profile";
import { ButtonLink, delay } from "@/components/ui/primitives";
import CopyEmail from "@/components/ui/CopyEmail";

const channels = [
  { label: "Email", value: person.email, href: `mailto:${person.email}`, icon: FiMail, external: false },
  { label: "Phone", value: person.phone, href: person.phoneHref, icon: FiPhone, external: false },
  { label: "LinkedIn", value: person.name, href: person.links.linkedin, icon: FiLinkedin, external: true },
  { label: "GitHub", value: "anshdoshi", href: person.links.github, icon: FiGithub, external: true },
  { label: "LeetCode", value: "anshdoshi2305", href: person.links.leetcode, icon: SiLeetcode, external: true },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" aria-hidden />
      {/* Ambient orbs */}
      <div
        className="animate-float pointer-events-none absolute -top-32 right-[-5%] -z-10 h-[560px] w-[560px] rounded-full bg-signal/[0.09] blur-[130px]"
        aria-hidden
      />
      <div
        className="animate-float-alt pointer-events-none absolute bottom-0 left-[-8%] -z-10 h-[400px] w-[400px] rounded-full bg-signal-2/[0.06] blur-[110px]"
        aria-hidden
      />
      <div
        className="animate-float pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/[0.04] blur-[100px]"
        aria-hidden
      />

      <div className="page-x flex flex-col items-center text-center">
        {/* Eyebrow */}
        <p data-reveal className="eyebrow flex items-center gap-3">
          <span className="text-signal">07</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden />
          Contact
        </p>

        {/* Headline */}
        <h2
          id="contact-title"
          data-reveal
          style={delay(1)}
          className="mt-8 max-w-3xl text-display-lg font-medium text-fg"
        >
          Hiring for identity, search or AI features?{" "}
          <span className="text-accent-gradient font-serif italic">Let&apos;s talk.</span>
        </h2>

        <p
          data-reveal
          style={delay(2)}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          Open to full stack and software engineering roles. Based in {person.location} and{" "}
          {person.relocation.toLowerCase()}. The fastest way to reach me is email.
        </p>

        {/* CTA Buttons */}
        <div
          data-reveal
          style={delay(3)}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <ButtonLink href={`mailto:${person.email}`} icon={<FiArrowUpRight aria-hidden />}>
            Email me
          </ButtonLink>
          <CopyEmail email={person.email} />
          <ButtonLink href={site.resumeDownload} download="Ansh_Doshi_Resume.pdf" variant="ghost" icon={<FiArrowUpRight aria-hidden />}>
            Resume (PDF)
          </ButtonLink>
        </div>

        {/* Divider */}
        <div className="glow-divider mt-16 w-full max-w-3xl" aria-hidden />

        {/* Contact channels */}
        <ul className="mt-8 grid w-full max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((c, i) => {
            const Icon = c.icon;
            return (
              <li key={c.label} data-reveal style={delay(i + 4, 60)}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
                  className="contact-channel group text-left backdrop-blur-sm"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-ink transition-all duration-300 group-hover:border-signal/40 group-hover:bg-signal/10 group-hover:text-signal">
                    <Icon aria-hidden className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint">
                      {c.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-medium text-fg">
                      {c.value}
                    </span>
                  </span>
                  <FiArrowUpRight
                    aria-hidden
                    className="h-4 w-4 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                  />
                  {c.external ? <span className="sr-only">(opens in a new tab)</span> : null}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
