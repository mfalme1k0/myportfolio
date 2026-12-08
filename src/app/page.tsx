import Link from "next/link";
import Terminal from "./components/Terminal";
import ContactForm from "./components/ContactForm";

const projects = [
  {
    n: "02",
    category: "Backend engineering / Observability",
    name: "Marquee",
    description:
      "A shared film-screening HTTP + JSON API. I worked through the service layer and implemented structured logging to the console, an append-only file, and SQLite, integrated across the application.",
    stack: "Java 21 · SQLite JDBC · Gson · SLF4J · Logback",
    status: "Implemented",
    href: "/work/marquee",
    action: "Read case study ↗",
  },
  {
    n: "03",
    category: "Small business / Product engineering",
    name: "Ratibu",
    description:
      "A small-business cash-book concept for tracking bookings, income, and cash entries. The backend is being shaped around clear domain boundaries and reliable monetary calculations.",
    stack: "Java · Spring Boot · Maven",
    status: "In development",
    href: "https://github.com/mfalme1k0/Ratibu2.0",
    action: "View repository ↗",
  },
  {
    n: "04",
    category: "Data engineering / Persistence",
    name: "Rental Tracker",
    description:
      "A Java rental-management application focused on relational constraints, transaction handling, database migration, CSV imports, and tests for data integrity and failure scenarios.",
    stack: "Java · JDBC · SQLite · JUnit 5",
    status: "Working application",
    href: null,
    action: null,
  },
];

const process = [
  ["Understand the problem", "Start with the people who live with it, not the technology."],
  ["Model the data", "Clear domain boundaries, constraints and migrations before features."],
  ["Make it reliable", "Automated tests for the happy path and for failure scenarios."],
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
          <p className="hero-kicker">AI Product Builder &amp; Software Engineer</p>
          <h1>
            I build <mark>useful software</mark> for real-world problems.
          </h1>
          <p className="lead">
            Backend-first engineer studying AI Product Engineering at Kood Nairobi. I work from
            the problem and the data model outward: building reliable services, testing the edges,
            and adding intelligence where it genuinely helps.
          </p>
          <div className="actions">
            <a className="btn solid" href="#work">Explore selected work ↓</a>
            <a className="btn" href="#contact">Get in touch ↗</a>
          </div>
        </div>
        <Terminal />
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="track">
          {[...skills, ...skills].map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>

      <section className="wrap block" id="work">
        <p className="eyebrow">Selected work / 2026</p>
        <h2>Four projects. Four different engineering questions.</h2>

        <article className="featured-project">
          <div className="featured-topline">
            <span>01 / Featured case study</span>
            <span>Healthcare infrastructure · In development</span>
          </div>
          <div className="featured-grid">
            <div className="featured-mark" aria-hidden="true">
              <span>MTB</span>
              <span className="featured-mark-caption">FACILITY → HUB</span>
            </div>
            <div className="featured-copy">
              <p className="cat">OFFLINE-FIRST SYSTEMS / HEALTHCARE</p>
              <h3>Matibabu</h3>
              <p className="featured-deck">Medical records that don’t stop when the internet does.</p>
              <p className="featured-description">
                An offline-first electronic medical records platform built around facility-level
                clinical workflows. The case study explores the backend, local persistence,
                security, and the distinction between implemented workflows and synchronisation
                still in development.
              </p>
              <div className="featured-bottom">
                <span>Java · Spring Boot · SQLite · PostgreSQL · Flyway</span>
                <Link href="/work/matibabu">Explore the case study ↗</Link>
              </div>
            </div>
          </div>
        </article>

        <ul className="rows project-rows">
          {projects.map((p) => (
            <li className="row" key={p.n}>
              <span className="num">{p.n}</span>
              <div className="main">
                <p className="cat">{p.category}</p>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                {p.href && <a className="row-action" href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel={p.href.startsWith("http") ? "noreferrer" : undefined}>{p.action}</a>}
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
          <h2>Curious by nature. <mark>Engineer by practice.</mark></h2>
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
          <ul className="chips">{skills.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap block contact-in">
          <div>
            <p className="eyebrow">Open to opportunities</p>
            <h2>Let’s build something <mark>useful.</mark></h2>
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
