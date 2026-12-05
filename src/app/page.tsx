import Terminal from "./components/Terminal";
import ContactForm from "./components/ContactForm";

const projects = [
  {
    n: "01",
    category: "Healthcare / Backend",
    name: "Matibabu",
    description:
      "An offline-first electronic medical records platform. My work focuses on clinical persistence, backend architecture, security, automated testing, and planning facility-based data synchronization.",
    stack: "Java · Spring Boot · SQLite · JPA · Flyway",
    status: "In development",
  },
  {
    n: "02",
    category: "Data / Persistence",
    name: "Rental Tracker",
    description:
      "A Java rental management application with relational constraints, transaction handling, database migrations, and automated tests for data integrity and failure scenarios.",
    stack: "Java · JDBC · SQLite · JUnit 5",
    status: "Working application",
  },
  {
    n: "03",
    category: "Small business / Product",
    name: "Ratibu",
    description:
      "A small-business software concept for tracking bookings, income, and cash entries. The backend is being shaped around clear domain boundaries and reliable monetary calculations.",
    stack: "Java · Spring Boot · Maven",
    status: "In development",
  },
];

const process = [
  ["Understand the problem", "Start with the people who live with it, not the technology."],
  ["Model the data", "Clear domain boundaries, constraints and migrations before features."],
  ["Make it reliable", "Automated tests for the happy path and for the failures."],
  ["Add the intelligence", "Layer AI onto a solid foundation, where it genuinely helps."],
];

const skills = [
  "Java", "Spring Boot", "REST APIs", "SQL", "PostgreSQL", "SQLite",
  "JPA / Hibernate", "Flyway", "JUnit 5", "TypeScript", "Next.js", "AI Product Engineering",
];

export default function Home() {
  return (
    <main id="home">
      <nav className="nav">
        <div className="wrap nav-in">
          <a className="logo" href="#home">FS.</a>
          <div className="links">
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <section className="wrap hero">
        <div>
          <p className="status"><i /> Nairobi, Kenya · Open to junior roles &amp; freelance</p>
          <h1>
            I build <mark>AI products</mark> that work for real people.
          </h1>
          <p className="lead">
            Backend-first engineer studying AI Product Engineering at Kood Nairobi. I turn messy,
            real-world problems into reliable, tested software, then add the intelligence.
          </p>
          <div className="actions">
            <a className="btn solid" href="#work">See my work →</a>
            <a className="btn" href="#contact">Get in touch ↗</a>
          </div>
        </div>
        <Terminal />
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="track">
          {[...skills, ...skills].map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      </div>

      <section className="wrap block" id="work">
        <p className="eyebrow">Selected work</p>
        <h2>Things I’ve been building.</h2>
        <ul className="rows">
          {projects.map((p) => (
            <li className="row" key={p.n}>
              <span className="num">{p.n}</span>
              <div className="main">
                <p className="cat">{p.category}</p>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </div>
              <div className="meta">
                <span className="tag">{p.status}</span>
                <p>{p.stack}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="band" id="process">
        <div className="wrap block">
          <p className="eyebrow">How I build</p>
          <h2>From problem to product.</h2>
          <ol className="steps">
            {process.map(([t, d], i) => (
              <li key={t}>
                <span className="num">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap block about" id="about">
        <div>
          <p className="eyebrow">About me</p>
          <h2>
            Curious by nature. <mark>Engineer by practice.</mark>
          </h2>
        </div>
        <div>
          <p>
            I’m a software developer studying AI Product Engineering at Kood Nairobi. My background
            spans hospitality, creative interests, and technology.
          </p>
          <p>
            I enjoy understanding how systems work, making careful engineering decisions, and
            building useful products. My current focus is backend development, persistence, API
            design, and automated testing, while growing my full-stack and AI product engineering
            skills.
          </p>
          <ul className="chips">
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap block contact-in">
          <div>
            <p className="eyebrow">Open to opportunities</p>
            <h2>
              Let’s build something <mark>useful.</mark>
            </h2>
            <p>
              I’m interested in junior engineering opportunities and practical freelance projects.
              Send a message and I’ll reply.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="wrap foot">
        <span>FS. · Nairobi, Kenya</span>
        <span>Designed with intention. Built with code.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
