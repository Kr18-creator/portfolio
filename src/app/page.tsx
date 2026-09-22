import {
  education,
  experience,
  profile,
  projects,
  type TimelineItem,
} from "@/data/portfolio";

const nav = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-16">
      <h2 className="mb-8 font-mono text-sm uppercase tracking-widest text-accent">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="space-y-8 border-l border-border pl-6">
      {items.map((item) => (
        <li key={`${item.org}-${item.title}`} className="relative">
          <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h4 className="font-semibold">
              {item.title} <span className="text-muted">· {item.org}</span>
            </h4>
            <span className="font-mono text-sm text-muted">{item.period}</span>
          </div>
          {item.points.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <a href="#" className="font-semibold">
            {profile.name}
          </a>
          <ul className="flex gap-4 text-sm text-muted sm:gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4">
        <section className="py-24">
          <p className="font-mono text-sm text-accent">Hi, I&apos;m</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-xl text-muted sm:text-2xl">{profile.role}</p>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-2.5 font-medium text-white hover:opacity-90"
            >
              View projects
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-border px-5 py-2.5 font-medium hover:bg-card"
            >
              Resume
            </a>
          </div>
        </section>

        <Section id="about" title="About">
          <div className="space-y-4 text-lg text-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border bg-card px-3 py-1 font-mono text-sm text-muted"
              >
                {skill}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col rounded-xl border border-border bg-card p-5"
              >
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="mt-2 flex-1 text-muted">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex gap-4 text-sm font-medium">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      Live demo ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience & Education">
          <h3 className="mb-6 text-xl font-semibold">Experience</h3>
          <Timeline items={experience} />
          <h3 className="mb-6 mt-12 text-xl font-semibold">Education</h3>
          <Timeline items={education} />
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-xl text-lg text-muted">
            I&apos;m open to new opportunities and collaborations. The best way
            to reach me is by email.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg bg-accent px-5 py-2.5 font-medium text-white hover:opacity-90"
            >
              {profile.email}
            </a>
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border px-5 py-2.5 font-medium hover:bg-card"
              >
                {s.label}
              </a>
            ))}
          </div>
        </Section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
