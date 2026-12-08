import Link from "next/link";

type CaseStudySection = {
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ProjectCaseStudyData = {
  number: string;
  category: string;
  title: string;
  subtitle: string;
  status: string;
  stack: string[];
  repository: string;
  contribution: string;
  sections: CaseStudySection[];
  currentState: {
    implemented: string[];
    inProgress: string[];
  };
};

export default function ProjectCaseStudy({
  project,
}: {
  project: ProjectCaseStudyData;
}) {
  return (
    <main className="case-study">
      <nav className="nav">
        <div className="wrap nav-in">
          <Link className="logo" href="/#home">FS.</Link>
          <div className="links">
            <Link href="/#work">Selected work</Link>
            <Link href="/#about">About</Link>
            <Link href="/#contact">Contact</Link>
          </div>
        </div>
      </nav>

      <header className="case-hero wrap">
        <div className="case-topline">
          <span>{project.number} / {project.category}</span>
          <span>{project.status}</span>
        </div>
        <p className="eyebrow">Engineering case study</p>
        <h1>{project.title}<span className="case-period">.</span></h1>
        <p className="case-subtitle">{project.subtitle}</p>
        <div className="case-actions">
          <a className="btn solid" href={project.repository} target="_blank" rel="noreferrer">View repository ↗</a>
          <Link className="btn" href="/#work">All projects ↑</Link>
        </div>
        <div className="case-stack" aria-label="Technology stack">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
      </header>

      <section className="case-body wrap">
        <aside className="case-aside">
          <p className="eyebrow">My contribution</p>
          <p>{project.contribution}</p>
          <div className="case-aside-rule" />
          <p className="eyebrow">Project notes</p>
          <p className="case-small">This page distinguishes shipped functionality from architecture and work still in progress.</p>
        </aside>

        <div className="case-content">
          {project.sections.map((section) => (
            <article className="case-section" key={section.number}>
              <span className="case-section-number">{section.number}</span>
              <div>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && (
                  <ul className="case-bullets">
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}

          <section className="case-status">
            <p className="eyebrow">Implementation status</p>
            <div className="case-status-grid">
              <div>
                <h3>Implemented</h3>
                <ul>{project.currentState.implemented.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h3>In progress / planned</h3>
                <ul>{project.currentState.inProgress.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          </section>
        </div>
      </section>

      <footer className="wrap foot case-foot">
        <span>FS. · Nairobi, Kenya</span>
        <Link href="/#work">Back to selected work ↑</Link>
        <Link href="/#contact">Get in touch ↗</Link>
      </footer>
    </main>
  );
}
