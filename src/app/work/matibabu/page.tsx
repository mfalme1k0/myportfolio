import ProjectCaseStudy, { type ProjectCaseStudyData } from "../../components/ProjectCaseStudy";

const project: ProjectCaseStudyData = {
  number: "01",
  category: "Healthcare infrastructure / Backend systems",
  title: "Matibabu",
  subtitle: "Medical records that don't stop when the internet does.",
  status: "In development",
  stack: ["Java", "Spring Boot", "Spring Security", "JPA / Hibernate", "PostgreSQL", "SQLite", "Flyway", "JUnit 5"],
  repository: "https://github.com/mfalme1k0/matibabu",
  contribution: "Backend engineering within a 10-person project team. My work has involved clinical persistence, application services, security, database configuration and migrations, testing, and the facility-oriented architecture.",
  sections: [
    {
      number: "01",
      title: "The problem",
      paragraphs: [
        "A clinical system cannot assume that every facility has a stable internet connection. When connectivity drops, the ability to record and retrieve care information should not disappear with it.",
        "Matibabu is being developed around that constraint: support facility-level clinical work locally, while establishing a safe path for data to move between facilities and a central service when connectivity is available."
      ]
    },
    {
      number: "02",
      title: "A facility-oriented foundation",
      paragraphs: [
        "The backend is organised around healthcare workflows and domain boundaries rather than treating the product as a collection of unrelated CRUD endpoints. Facility context is an important part of how the application is configured and how local work is represented.",
        "The persistence setup supports a local SQLite profile and a PostgreSQL profile. Flyway manages schema evolution, while Hibernate validates the mapped model against the schema rather than silently creating production tables."
      ],
      bullets: [
        "Patient records and clinical encounters",
        "Medical records with vitals, observations, diagnoses and treatments",
        "Referral workflows, including completion and cancellation",
        "Facility and department management",
        "Clinician authentication and role-based access control"
      ]
    },
    {
      number: "03",
      title: "Engineering decisions",
      paragraphs: [
        "The backend uses Java and Spring Boot, with Spring Security for authentication and authorisation, Spring Data JPA / Hibernate for persistence, and Flyway for versioned database migrations. The test suite uses JUnit 5 and Mockito, with an in-memory SQLite configuration for relevant backend tests.",
        "The important architectural distinction is between local clinical operation and later synchronisation. Facility-local persistence is part of the implemented foundation; the complete offline-to-hub synchronisation workflow is not presented as finished."
      ],
      bullets: [
        "Keep facility workflows usable without making every request depend on a central service",
        "Use explicit database migrations and schema validation",
        "Keep authentication and facility roles within the backend security boundary",
        "Document the synchronisation direction through architecture decisions before implementing the full pipeline"
      ]
    },
    {
      number: "04",
      title: "What comes next",
      paragraphs: [
        "The next architectural work is the facility-to-hub synchronisation path: application-service outbox events, a sync client, hub ingestion, and patient identity matching. The PWA's current service worker caches the application shell; patient data is not described as being fully available offline in the browser yet.",
        "Reporting and interoperability with systems such as KHIS / DHIS2 are also part of the longer-term direction, not claims about completed integrations."
      ]
    }
  ],
  currentState: {
    implemented: [
      "Core patient, encounter and medical-record API workflows",
      "Vitals, observations, diagnoses and treatment records",
      "Referral workflows and facility / department operations",
      "Clinician authentication and role-based access control",
      "SQLite local profile, PostgreSQL configuration and Flyway migrations"
    ],
    inProgress: [
      "Facility-to-hub synchronisation and patient identity matching",
      "Offline write queue in the PWA; patient data is not currently cached by the service worker",
      "Facility and device identity for synchronisation",
      "Reporting and interoperability integrations"
    ]
  }
};

export default function MatibabuPage() {
  return <ProjectCaseStudy project={project} />;
}
