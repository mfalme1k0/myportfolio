
const projects = [
  {
    number: "01",
    category: "HEALTHCARE / BACKEND",
    name: "Matibabu",
    description:
      "An offline-first electronic medical records platform. My work focuses on clinical persistence, backend architecture, security, automated testing, and planning facility-based data synchronization.",
    technologies: "Java · Spring Boot · SQLite · JPA · Flyway",
    status: "In development",
    theme: "sage",
  },
  {
    number: "02",
    category: "DATA / PERSISTENCE",
    name: "Rental Tracker",
    description:
      "A Java rental management application with relational constraints, transaction handling, database migrations, and automated tests for data integrity and failure scenarios.",
    technologies: "Java · JDBC · SQLite · JUnit 5",
    status: "Working application",
    theme: "sand",
  },
  {
    number: "03",
    category: "SMALL BUSINESS / PRODUCT",
    name: "Ratibu",
    description:
      "A small-business software concept for tracking bookings, income, and cash entries. The backend is being shaped around clear domain boundaries and reliable monetary calculations.",
    technologies: "Java · Spring Boot · Maven",
    status: "In development",
    theme: "peach",
  },
];

const skills = [
  "Java",
  "Spring Boot",
  "REST APIs",
  "SQL",
  "PostgreSQL",
  "SQLite",
  "JPA / Hibernate",
  "Flyway",
  "JUnit 5",
  "TypeScript",
  "Next.js",
  "AI Product Engineering",
];

export default function Home() {
  return (
    <main>
      <nav className="nav container">
        <a className="wordmark" href="#home" aria-label="Home">
          FS<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact ↗</a>
        </div>
      </nav>

      <section className="hero container" id="home">
        <div className="hero-copy">
          <p className="eyebrow">
            SOFTWARE ENGINEER &amp; AI PRODUCT BUILDER
          </p>

          <h1>
            Building useful things.
            <br />
            <span>Thoughtfully.</span>
          </h1>

          <p className="intro">
            I build software that solves practical problems,
            from reliable backend systems to digital products
            designed around how people actually work.
          </p>

          <div className="hero-tags">
            <span>Backend Engineering</span>
            <span>Full-Stack Development</span>
            <span>AI Product Engineering</span>
          </div>

          <p className="availability">
            <span className="status-dot" />
            Nairobi, Kenya · Open to roles and freelance work
          </p>

          <a className="text-link" href="#work">
            Explore selected work <span>↗</span>
          </a>
        </div>

        <div
          className="art-frame"
          role="img"
          aria-label="Abstract collage artwork in terracotta, olive and cream"
        >
          <div className="art-sun" />
          <div className="art-paper" />
          <div className="art-leaf leaf-one" />
          <div className="art-leaf leaf-two" />
          <div className="art-line" />
          <div className="art-stamp">CODE / PEOPLE / IMPACT</div>
          <p className="art-caption">
            Better systems
            <br />
            for real people.
          </p>
          <span className="art-index">FIG. 001 — IN PROGRESS</span>
        </div>

        <span className="hero-index">INDEPENDENT THINKING. PRACTICAL BUILDING.</span>
      </section>

      <section className="work-section" id="work">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A FEW THINGS I'VE BEEN BUILDING</p>
              <h2>Selected work<span>.</span></h2>
            </div>
            <p className="section-note">
              Practical problems.
              <br />
              Thoughtful engineering.
              <br />
              Continuous learning.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className={`project-card ${project.theme}`}
                key={project.number}
              >
            
                <div className="project-top">
                  <span className="project-number">
                    / {project.number}
                  </span>
                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-footer">
                  <span>TECHNOLOGIES</span>
                  <p>{project.technologies}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section container" id="about">
        <div className="about-art">
          <div className="about-sun" />
          <div className="about-photo-placeholder">
            <span>YOUR PHOTO</span>
            <p>A little more about the person behind the code.</p>
          </div>
          <span className="about-art-label">STAY CURIOUS / 001</span>
        </div>

        <div className="about-content">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>
            Curious by nature.
            <br />
            <span>Engineer by practice.</span>
          </h2>

          <p>
            I'm a software developer studying AI Product Engineering
            at Kood Nairobi. My background spans hospitality,
            creative interests, and technology.
          </p>
          <p>
            I enjoy understanding how systems work, making careful
            engineering decisions, and building useful products.
            My current focus is backend development, persistence,
            API design, and automated testing, while growing my
            full-stack and AI product engineering skills.
          </p>

          <h3>Tools I work with</h3>
          <div className="skill-list">
            {skills.map((skill) => (
              <span className="skill" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-inner">
          <div>
            <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
            <h2>
              Let's make
              <br />
              something <span>useful.</span>
            </h2>
          </div>

          <div className="contact-copy">
            <p>
              I'm interested in junior engineering opportunities
              and practical freelance projects. If you have
              something worth building, let's talk.
            </p>
            <p className="contact-note">
              I respond to all inquiries, but please note that
              I may not be able to take on every project.
            </p>
            <a
              className="text-link"
              href="mailto:fidel.shikokoti@gmail.com"
            >
              Get in touch <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer container">
        <a className="wordmark" href="#home">
          FS<span>.</span>
        </a>
        <p>Designed with intention. Built with code.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
