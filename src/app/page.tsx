
const projects = [
  {
    number: "01",
    name: "Matibabu",
    type: "HEALTHCARE SYSTEMS",
    status: "IN DEVELOPMENT",
    summary:
      "Medical records that don't stop when the internet does.",
    detail:
      "Building an offline-first EMR backend, with clinical persistence, database migrations, authentication, and automated tests. Current architectural work includes facility-level data ownership and synchronization planning.",
    stack: "Java / Spring Boot / SQLite / JPA / Flyway",
    note: "The difficult question: what happens when local data must eventually meet a central system?",
  },
  {
    number: "02",
    name: "Rental Tracker",
    type: "DATA INTEGRITY",
    status: "WORKING APPLICATION",
    summary:
      "Rental rules belong in the system, not just in the user interface.",
    detail:
      "Worked on Java persistence infrastructure using SQLite and JDBC. The database enforces business rules through constraints and triggers, while transaction handling and automated tests cover migration and failure scenarios.",
    stack: "Java / JDBC / SQLite / JUnit 5 / Maven",
    note: "A useful lesson: a successful happy path tells you very little about failure handling.",
  },
  {
    number: "03",
    name: "Ratibu",
    type: "SMALL BUSINESS TOOLS",
    status: "IN DEVELOPMENT",
    summary:
      "A clearer record of the money moving through a small business.",
    detail:
      "Designing a backend for bookings, income, and cash or payment entries. The focus is on clear domain boundaries and representing monetary values reliably.",
    stack: "Java / Spring Boot / Maven",
    note: "The product question: how do you make everyday record-keeping less cumbersome?",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Backend systems",
    description: "Java, Spring Boot, APIs, application structure",
  },
  {
    number: "02",
    title: "Data & persistence",
    description: "SQL, SQLite, PostgreSQL, JPA, migrations",
  },
  {
    number: "03",
    title: "Testing & reliability",
    description: "JUnit 5, business rules, edge cases, failure paths",
  },
  {
    number: "04",
    title: "Product development",
    description: "TypeScript, Next.js, practical product thinking",
  },
];

export default function Home() {
  return (
    <main>
      <header className="masthead">
        <a className="masthead-name" href="#top">
          FIDEL SHIKOKOTI<span>.</span>
        </a>

        <p className="masthead-edition">
          SOFTWARE / SYSTEMS / EXPERIMENTS
        </p>

        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact ↗</a>
        </nav>
      </header>

      <section className="opening page-grid" id="top">
        <div className="opening-main">
          <p className="kicker">
            INDEPENDENTLY BUILDING / NAIROBI, KE
          </p>

          <h1>
            I make things
            <br />
            <span>work.</span>
            <br />
            I ask why
            <br />
            they matter.
          </h1>

          <p className="opening-copy">
            I'm a software developer interested in the space
            between a technical problem and a useful product.
            Lately, that means backend systems, data integrity,
            and software built for the realities of everyday work.
          </p>

          <a className="underlined-link" href="#work">
            READ THE PROJECT NOTES <span>↓</span>
          </a>
        </div>

        <aside className="opening-aside">
          <div className="portrait-frame">
            <div className="portrait-placeholder">
              <span className="portrait-cross">+</span>
              <p>PORTRAIT / 001</p>
              <span className="portrait-small">
                IMAGE TO BE ADDED
              </span>
            </div>
          </div>

          <p className="aside-caption">
            <span>FIG. 001</span>
            A person behind the process. Photograph forthcoming.
          </p>

          <div className="margin-note">
            <span className="note-mark">↳</span>
            <p>
              Interested in how things are made, why they break,
              and what makes them worth using.
            </p>
          </div>
        </aside>

        <div className="opening-footer">
          <span>AVAILABLE FOR SELECT OPPORTUNITIES</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-bar">
          <span>01 / SELECTED WORK</span>
          <span>PROJECTS, NOT PITCH DECKS</span>
        </div>

        <div className="work-intro page-grid">
          <h2>
            Work in
            <br />
            <em>progress.</em>
          </h2>
          <p>
            A selection of systems and product ideas I've been
            working on. Each one is an opportunity to understand
            a problem more deeply and make deliberate engineering
            decisions.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article
              className="project-entry"
              key={project.number}
            >
              <div className="project-index">
                <span>{project.number}</span>
                <span className="project-type">{project.type}</span>
              </div>

              <div className="project-body">
                <div className="project-heading">
                  <h3>{project.name}</h3>
                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <p className="project-summary">
                  {project.summary}
                </p>

                <p className="project-detail">
                  {project.detail}
                </p>

                <p className="project-stack">
                  <span>BUILT WITH</span> {project.stack}
                </p>

                <blockquote className="project-note">
                  {project.note}
                </blockquote>
              </div>

              <span className="project-arrow" aria-hidden="true">
                ↘
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section page-grid" id="about">
        <div className="about-heading">
          <p className="kicker">02 / THE PERSON & THE PRACTICE</p>
          <h2>
            Curious
            <br />
            <em>on purpose.</em>
          </h2>
        </div>

        <div className="about-copy">
          <p className="about-lead">
            I'm studying AI Product Engineering at Kood Nairobi.
            My path into technology also runs through hospitality
            and creative interests.
          </p>

          <p>
            That mix influences how I approach building things:
            understand the people involved, make the underlying
            system dependable, and don't confuse complexity with
            usefulness.
          </p>

          <p>
            My current engineering focus is Java, Spring Boot,
            persistence, API design, and testing. I'm also
            expanding my full-stack practice through TypeScript
            and Next.js.
          </p>

          <p className="handwritten">
            Still learning. Still making. Still asking better
            questions.
          </p>
        </div>
      </section>

      <section className="capabilities-section">
        <div className="section-bar">
          <span>03 / CURRENT TOOLKIT</span>
          <span>WHAT I'M WORKING WITH</span>
        </div>

        <div className="capability-list">
          {capabilities.map((capability) => (
            <div className="capability" key={capability.number}>
              <span className="capability-number">
                {capability.number}
              </span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-top">
          <span>04 / THE NEXT CHAPTER</span>
          <span>OPEN TO A GOOD CONVERSATION</span>
        </div>

        <h2>
          Have something
          <br />
          <em>worth building?</em>
        </h2>

        <div className="contact-bottom">
          <p>
            I'm open to junior software engineering roles and
            thoughtful freelance projects. If there's a problem
            you'd like to work through together, let's talk.
          </p>

          <p className="contact-placeholder">
            CONTACT DETAILS TO BE ADDED
          </p>
        </div>
      </section>

      <footer className="site-footer">
        <a className="masthead-name" href="#top">
          YOUR NAME<span>.</span>
        </a>
        <p>Made with care, curiosity, and code.</p>
        <a href="#top">BACK TO THE TOP ↑</a>
      </footer>
    </main>
  );
}
