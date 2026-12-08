import ProjectCaseStudy, { type ProjectCaseStudyData } from "../../components/ProjectCaseStudy";

const project: ProjectCaseStudyData = {
  number: "02",
  category: "Backend engineering / Observability",
  title: "Marquee",
  subtitle: "A shared film-screening API with an event trail across the console, log file, and database.",
  status: "Implemented",
  stack: ["Java 21", "HTTP + JSON", "SQLite JDBC", "Gson", "SLF4J 2.0.13", "Logback 1.5.6"],
  repository: "https://github.com/mfalme1k0/marquee",
  contribution: "I worked through the service layer and then implemented the logging infrastructure across the film, genre, screening, and HTTP handling paths.",
  sections: [
    {
      number: "01",
      title: "The engineering question",
      paragraphs: [
        "An HTTP server can return the right response and still leave developers with too little information about what happened inside the application. Marquee is a shared film-screening catalogue exposed as an HTTP + JSON API. Its logging system makes notable application events visible and queryable without relying on ad-hoc print statements.",
        "The goal was to make service activity observable through three sinks: console output for immediate feedback, an append-only log file for a durable text trail, and SQLite storage for querying events with SQL."
      ]
    },
    {
      number: "02",
      title: "A logging path with structure",
      paragraphs: [
        "The implementation records structured events in three places: stderr, an append-only log file, and a `log_events` table in the SQLite database. A structured logger provides a consistent application-facing interface, with SLF4J 2.0.13 and Logback 1.5.6 underneath. The application itself uses Java 21, `com.sun.net.httpserver`, SQLite through JDBC, and Gson rather than a web framework or ORM.",
        "Logging was integrated into film, genre and screening operations, startup and database events, and HTTP request handling. If one logging sink fails, the other sinks continue working and the application records a `logging.failure` event where possible."
      ],
      bullets: [
        "Log-event record and database persistence",
        "Structured logger abstraction",
        "Film service event logging",
        "Genre service event logging",
        "Screening service event logging",
        "HTTP-layer integration"
      ]
    },
    {
      number: "03",
      title: "Incremental implementation",
      paragraphs: [
        "I split the work into small commits so that the infrastructure and each integration step remained reviewable. The sequence moved from the log-entry record and database storage to the structured logger, then through each service and finally the HTTP layer.",
        "That progression made it easier to reason about where events originate and to keep logging concerns consistent across the application."
      ],
      bullets: [
        "5a67ad9 — log-entry record setup",
        "d2d28f1 — database logging event storage",
        "03ac979 — structured logger",
        "14995e7 / a338fb5 / 34f15d7 — film, genre and screening service events",
        "da3a471 — HTTP integration"
      ]
    },
    {
      number: "04",
      title: "What this demonstrates",
      paragraphs: [
        "Marquee shows a different side of backend work from implementing endpoints: designing a cross-cutting concern, giving it a persistence model, integrating it at meaningful application boundaries, and keeping the implementation reviewable through atomic changes.",
        "The repository documents tests for line formatting, redaction, escaping, all three sinks, sink-failure paths, concurrency, real SQLite persistence, and HTTP integration. The case study does not claim production deployment or performance outcomes that have not been measured."
      ]
    }
  ],
  currentState: {
    implemented: [
      "Structured events written to console, append-only file, and SQLite `log_events` storage",
      "Film, genre, screening, startup, database, and HTTP event logging",
      "Sensitive-field redaction and newline escaping",
      "Logging sink failure isolation",
      "Unit, repository, logging, and HTTP integration tests"
    ],
    inProgress: [
      "Further product work and maintenance beyond the current documented API and logging scope"
    ]
  }
};

export default function MarqueePage() {
  return <ProjectCaseStudy project={project} />;
}
