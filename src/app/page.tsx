import { education, experience, profile, projects, type TimelineItem } from "@/data/portfolio";
import PortfolioEnhancements from "@/components/PortfolioEnhancements";

const nav = [
  ["#about", "About"], ["#experience", "Experience"], ["#projects", "Projects"],
  ["#education", "Education"], ["#skills", "Skills"], ["#contact", "Contact"],
] as const;

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <article className="timeline-item" key={`${item.org}-${item.title}`}>
          <div className="timeline-dot" />
          <div className="timeline-heading">
            <div><p className="timeline-period">{item.period}</p><h3>{item.title}</h3><p className="timeline-org">{item.org}</p></div>
          </div>
          <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </article>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <PortfolioEnhancements />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Back to top"><span>KR</span><b>KUMARI RASHMI</b></a>
        <nav aria-label="Main navigation">
          {nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="resume-link" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Resume ↗</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-watermark" aria-hidden="true">KUMARI</div>
          <div className="hero-orbit" aria-hidden="true"><span /><i /></div>
          <div className="hero-scanline" aria-hidden="true" />
          <p className="eyebrow">AI · BACKEND · TECHNICAL LEAD</p>
          <div className="hero-grid">
            <div className="hero-copy">
              <h1><span>KUMARI</span><span>RASHMI</span></h1>
              <p className="hero-summary"><strong>Backend and GenAI engineer</strong> with 5+ years of experience building intelligent systems across <strong>pharma, supply chain, gaming and enterprise platforms</strong>. I turn complex problems into reliable, scalable products.</p>
            </div>

            <aside className="hero-panel">
              <div className="availability"><span><i /> OPEN FOR WORK</span><b>IMMEDIATE</b></div>
              <dl>
                <div><dt>Focus</dt><dd>Backend · GenAI · System Design</dd></div>
                <div><dt>Location</dt><dd>Bengaluru · Open to Remote</dd></div>
                <div><dt>Type</dt><dd>Full-Time · Consulting</dd></div>
              </dl>
            </aside>
          </div>

          <div className="stats" aria-label="Career statistics">
            <div><strong>5+</strong><span>YEARS</span></div>
            <div><strong>10M+</strong><span>DATA RECORDS CORRECTED</span></div>
            <div><strong>37%</strong><span>FEWER STOCKOUTS</span></div>
            <div><strong>$25M</strong><span>COST SAVINGS</span></div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <p className="section-kicker">01 · PROFILE</p>
          <div className="section-grid">
            <h2>Building systems<br />that do the work.</h2>
            <div className="prose">{profile.about.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </section>

        <section id="experience" className="section">
          <p className="section-kicker">02 · EXPERIENCE</p>
          <Timeline items={experience} />
        </section>

        <section id="projects" className="section">
          <p className="section-kicker">03 · SELECTED WORK</p>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-number">0{index + 1}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">View source ↗</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <p className="section-kicker">04 · EDUCATION</p>
          <Timeline items={education} />
        </section>

        <section id="skills" className="section">
          <p className="section-kicker">05 · TOOLKIT</p>
          <h2 className="skills-title">Technologies<br />I work with.</h2>
          <p className="skills-summary">My toolkit combines product-minded engineering with production-grade backend, AI and cloud systems.</p>
          <div className="skills-grid">{profile.skills.map((skill) => <div key={skill}><span>•</span>{skill}</div>)}</div>
        </section>

        <section id="contact" className="contact-section">
          <p className="section-kicker">06 · CONTACT</p>
          <h2>Let's build<br />something useful.</h2>
          <div className="contact-actions">
            <a className="primary" href={`mailto:${profile.email}`}>Email me</a>
            <a href={profile.socials[1].href} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={profile.socials[0].href} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Resume ↗</a>
          </div>
          <p className="contact-meta">{profile.location} · {profile.email} · {profile.phone}</p>
        </section>
      </main>

      <footer><span>KR · KUMARI RASHMI</span><span>© {new Date().getFullYear()}</span></footer>
    </>
  );
}
