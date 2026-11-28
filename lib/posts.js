/* Blog content. Each post becomes /blog/[slug] with Article schema, and is listed in sitemap, RSS and llms.txt. */
export const POSTS = [
  {
    slug: "multi-tenant-saas-for-education",
    title: "Building a Multi-Tenant SaaS for Education",
    description: "How to design a multi-tenant school management SaaS: tenancy models, data isolation, academic-year modelling, plan limits and per-institute integrations.",
    date: "2026-11-02", read: "8 min read", tags: ["SaaS", "Architecture", "EdTech"],
    intro: "In education software, every school, college or coaching institute is a tenant. Each has its own students, staff, fee structures and academic year — and none of that data may ever leak into another institute’s workspace. Here is how we think about building a multi-tenant SaaS for education.",
    sections: [
      { h: "Pick a tenancy model on purpose", p: ["There are three common ways to separate tenants, and each trades isolation against cost and operational effort."], ul: [
        "Shared database, shared schema: every table carries a tenant_id. Cheapest to run and easiest to migrate, but isolation depends entirely on your code and queries.",
        "Schema per tenant: one database, one schema per institute. Stronger separation and easy per-tenant export, with more migration work as tenants grow.",
        "Database per tenant: the strongest isolation and simplest compliance story, but the highest cost and operational overhead.",
      ], p2: ["For most early-stage education products, a shared schema with strict tenant scoping is the pragmatic start, as long as isolation is enforced centrally rather than remembered by every developer."] },
      { h: "Enforce isolation in one place", p: ["Resolve the tenant from the authenticated user, never from a value the client sends. Store it in the request context and apply it in a single data-access layer so that no query can forget the filter.", "Add a second line of defence: PostgreSQL row-level security policies, or database views, so a bug in application code still cannot read another tenant’s rows. Finally, write tests that deliberately try to read and write across tenants — these are the tests that catch the expensive bugs."] },
      { h: "Model the academic year as a first-class idea", p: ["Education data is time-boxed. Classes, batches, fee structures, timetables and results all belong to an academic year, and institutes carry history forward while starting fresh each session. Making the academic year an explicit dimension in your schema avoids painful rewrites later.", "Keep financial records append-only where you can. Fee receipts, concessions and refunds need an audit trail more than they need edit buttons."] },
      { h: "Plans, limits and per-institute settings", p: ["Institutes range from a single coaching centre to a multi-campus group. Express plan tiers as feature flags and usage limits stored per tenant, so you can change what a plan includes without a deployment.", "The same applies to integrations. When each institute sends parent messages from its own WhatsApp number, those credentials are tenant-level secrets: encrypt them at rest, scope them to the tenant, and rotate them without touching other tenants."] },
      { h: "What we would tell a new team", p: ["Start with the simplest tenancy model you can defend, centralise tenant scoping, treat the academic year as core data, and make plan limits configuration rather than code. Everything else — reporting, notifications, exports — gets easier once those four choices are right."] },
    ],
  },
  {
    slug: "structuring-scalable-spring-boot-applications",
    title: "How We Structure Scalable Spring Boot Applications",
    description: "A practical guide to structuring Spring Boot apps: package by feature, thin controllers, DTOs, validation, Spring Security with JWT, migrations and testing.",
    date: "2026-10-26", read: "6 min read", tags: ["Spring Boot", "Java", "Backend"],
    intro: "Spring Boot makes it easy to start and just as easy to end up with a tangled codebase. These are the structural habits we use to keep Java backends readable and scalable as they grow.",
    sections: [
      { h: "Package by feature, not by layer", p: ["Instead of top-level controller, service and repository packages that mix every domain together, group code by feature: students, fees, attendance. Each feature package holds its own controller, service, repository, DTOs and tests.", "This keeps related code close, makes ownership clear and lets you extract a module later with far less pain. Start as a modular monolith; split into services only when a real scaling or team boundary demands it."] },
      { h: "Keep controllers thin and DTOs explicit", p: ["Controllers translate HTTP into method calls and back — nothing more. Business rules live in services. Expose DTOs rather than JPA entities so your API contract does not change every time a table does, and validate input at the edge with Jakarta Bean Validation annotations.", "Centralise error handling in a @RestControllerAdvice so every failure returns the same predictable JSON shape."] },
      { h: "Security and configuration", p: ["For APIs consumed by a React or mobile client, Spring Security with stateless JWT authentication and role-based authorisation is a solid default. Keep tokens short-lived and enforce permissions in the service layer, not only in the UI.", "Use profiles for environments, bind settings with @ConfigurationProperties instead of scattered @Value strings, and never commit secrets — read them from the environment."] },
      { h: "Database discipline", p: ["Version your schema with Flyway or Liquibase so every environment evolves the same way. Watch for N+1 queries, paginate every list endpoint from day one, and add indexes based on real query plans rather than guesses."] },
      { h: "Test at the right level", p: ["Use slice tests such as @WebMvcTest and @DataJpaTest for fast feedback, and Testcontainers to run integration tests against a real database. Add Spring Boot Actuator and structured logs early, so production behaviour is observable before it becomes a problem."] },
    ],
  },
  {
    slug: "idea-to-product-development-workflow",
    title: "From Idea to Product: Our Development Workflow",
    description: "Our four-stage product development workflow — discover, design, build, scale — and how it turns a rough idea into a reliable software product.",
    date: "2026-10-18", read: "7 min read", tags: ["Product", "Process", "Startups"],
    intro: "Good software starts long before the first commit. Our workflow has four stages — discover, design, build and scale — and each one exists to reduce a specific kind of risk.",
    sections: [
      { h: "Discover: understand the real problem", p: ["We begin with the people who will use the product: who they are, what they do today and where it hurts. For an institute, that means sitting with the front desk, the teacher and the accountant — not just the owner.", "The output is a short written brief: the problem, the users, the smallest version that is genuinely useful, and what we will deliberately leave out."] },
      { h: "Design: shape the solution with clarity", p: ["Before building, we sketch flows and data models. Screens are cheap to change; a wrong data model is not. We design the few journeys that matter most — for example collecting a fee or marking attendance — until they take as few steps as possible.", "Wherever a familiar channel already exists, we use it. If parents already live on WhatsApp, the product should meet them there rather than ask them to install something new."] },
      { h: "Build: ship small and iterate", p: ["We develop in short cycles, release to real users early and keep the main branch deployable. Automated tests guard the critical paths, and code review keeps the codebase consistent.", "Early feedback beats speculation. A working slice in front of users teaches more in a week than a month of planning."] },
      { h: "Scale: deploy, monitor, grow", p: ["Once a product has users, the work shifts to reliability: monitoring, backups, performance and cost. We add observability, set sensible limits and plan capacity from real usage rather than guesses.", "Then the loop restarts — new users, new problems, a better version."] },
    ],
  },
];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);
