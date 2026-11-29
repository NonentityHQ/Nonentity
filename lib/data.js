import {
  Code2, Users, Building2, Rocket, Layers, Bot, Zap, BarChart3, Box, GraduationCap,
  BookOpen, Globe, ShieldCheck, Coffee, Leaf, Atom, Terminal, Database, Cloud, Container,
  MoreHorizontal, Wind, Trophy, Award, Briefcase, School, Package, FlaskConical, Hand,
} from "lucide-react";

/* [label, href, section-id used by the scroll-spy (home page only)] */
export const NAV = [
  ["Work", "/#work", "work"], ["Services", "/#services", "services"], ["Approach", "/#approach", "approach"],
  ["Team", "/#team", "team"], ["Blog", "/blog", null],
];

export const PROJECTS = [
  {
    id: "campusinit", sv: ["product-engineering","automation","software-engineering"], n: "Campusinit", i: GraduationCap, c: "#2563eb", url: "https://campusinit.com", host: "campusinit.com",
    d: "WhatsApp-first school & institute management software.", t: ["SaaS", "School ERP", "WhatsApp"],
    thumb: "/projects/campusinit-thumb.webp", full: "/projects/campusinit-full.webp", hero: "/projects/campusinit-hero.webp",
    size: { thumb: [960, 600], full: [804, 8000], hero: [1600, 859] },
    tag: "School management software that runs on WhatsApp.",
    metaTitle: "Campusinit — WhatsApp-first School Management Software (School ERP)",
    metaDesc: "Case study: Campusinit, a school ERP and campus management system where fees, attendance, academics and parent communication run on the institute's own WhatsApp number.",
    kw: ["school management software", "school ERP", "WhatsApp school ERP", "campus management system", "fee management software", "attendance management system"],
    about: "A school ERP and institute management platform for schools, colleges and coaching institutes. Fees, attendance, academics and parent communication live in one place, and reminders, alerts and answers reach parents on the institute’s own WhatsApp number — so there is no parent app to install.",
    stats: [["10", "Modules in one workspace"], ["3", "Institute types supported"], ["3", "Export formats: CSV, Excel, PDF"], ["WhatsApp", "Parent alerts built in"]],
    pts: [
      "Fee collection with receipts, concessions and WhatsApp reminders",
      "Class & batch-wise attendance, with parent alerts after the teacher finalises it",
      "Academics: classes, subjects, timetable, exams and results",
      "Parents ask about fees, attendance and homework on WhatsApp in Hindi, English or Hinglish",
      "Mini, Standard and Enterprise plans for every institute size",
    ],
    features: ["School ERP", "WhatsApp automation", "Admission management", "Fee management", "Attendance tracking", "Parent communication", "AI-assisted notifications (a person confirms before anything is saved)", "Role-based access, multi-institute workspaces"],
    schema: "software", category: "BusinessApplication", os: "Web, WhatsApp",
  },
  {
    id: "persona", sv: ["product-engineering","software-engineering"], n: "Persona English", i: BookOpen, c: "#e0574f", url: "https://personaenglish.in", host: "personaenglish.in",
    d: "A modern learning platform for English speaking & communication.", t: ["Education", "Web", "Learning"],
    thumb: "/projects/persona-thumb.webp", full: "/projects/persona-full.webp", hero: "/projects/persona-hero.webp",
    size: { thumb: [640, 400], full: [1000, 3429], hero: [1000, 560] },
    tag: "Speak English with confidence.",
    metaTitle: "Persona English — Spoken English Learning Platform (Case Study)",
    metaDesc: "Case study: Persona English, an English speaking and communication learning platform with live and recorded classes, practice tests, a vocabulary booster, books and a mobile app.",
    kw: ["spoken English course online", "English speaking platform India", "vocabulary booster", "English practice tests"],
    about: "India’s trusted English learning platform with live and recorded classes, practice tests, a vocabulary booster, books and a mobile app.",
    stats: [["Live + recorded", "Class formats"], ["Vocabulary", "Booster tool"], ["Practice tests", "Exam-focused material"], ["Mobile app", "Learn on the go"]],
    pts: ["Live & recorded spoken English courses", "Practice tests, worksheets and exam-focused material", "Course store, offer countdowns and book store", "YouTube channel with free lessons for the community"],
    features: ["Live classes", "Recorded video lessons", "Practice tests & worksheets", "Vocabulary booster", "Course & book store", "Mobile app"],
    schema: "software", category: "EducationalApplication", os: "Web",
  },
  {
    id: "empirical", sv: ["software-engineering"], n: "Empirical Shiksha", i: Globe, c: "#4f8f3a", url: "https://empiricalshikshaabhiyan.org", host: "empiricalshikshaabhiyan.org",
    d: "An initiative for accessible and impactful education.", t: ["Initiative", "Web", "Education"],
    thumb: "/projects/empirical-thumb.webp", full: "/projects/empirical-full.webp", hero: "/projects/empirical-hero.webp",
    size: { thumb: [640, 400], full: [1000, 4188], hero: [1000, 560] },
    tag: "Learning today, for a stronger tomorrow.",
    metaTitle: "Empirical Shiksha Abhiyan — Education Initiative Website (Case Study)",
    metaDesc: "Case study: the website for Empirical Shiksha Abhiyan Samiti, a volunteer-led initiative in Khandwa for education, cleanliness, environment and mental well-being.",
    kw: ["education NGO Khandwa", "Eklavya batch free classes", "volunteer education initiative India"],
    about: "A community-driven initiative in Khandwa working on education, cleanliness, environment and mental well-being, powered by volunteers.",
    stats: [["4", "Core pillars"], ["Free", "Eklavya Batch classes"], ["Khandwa", "Where it works"], ["Registered", "Samiti"]],
    pts: ["Four pillars: Shiksha, Swachhata, Paryavaran, Mansik Swasthya", "Eklavya Batch: free classes for low-income families", "Gallery, journey timeline and social reels in one site", "Officially registered as Empirical Shiksha Abhiyan Samiti"],
    features: ["Shiksha (education)", "Swachhata (cleanliness)", "Paryavaran (environment)", "Mansik Swasthya (mental well-being)", "Eklavya Batch free classes", "Gallery & journey timeline"],
    schema: "ngo",
  },
  {
    id: "shadowspeak", sv: ["ai-systems-agents","software-engineering"], n: "ShadowSpeak 2.0", i: ShieldCheck, c: "#7c3aed", url: "https://complaint-portal-2.vercel.app/", host: "complaint-portal-2.vercel.app",
    d: "AI-assisted anonymous complaint portal for institutions.", t: ["AI", "Spring Boot", "React"],
    thumb: null, g: "linear-gradient(135deg,#2a1530,#6f3bd1)", hero: null, size: {},
    tag: "Speak up. Stay anonymous.",
    metaTitle: "ShadowSpeak 2.0 — AI-assisted Anonymous Complaint Portal (Case Study)",
    metaDesc: "Case study: ShadowSpeak 2.0, an anonymous grievance portal built with Spring Boot, React and Spring AI (Gemini) with text-to-SQL admin search.",
    kw: ["anonymous complaint portal", "Spring AI project", "text-to-SQL admin search", "grievance management system"],
    about: "A grievance portal where complaints stay anonymous. Gemini (through Spring AI) cleans up informal complaints before they are saved, and admins can search the data in plain English.",
    stats: [["4", "User roles"], ["JWT", "Stateless auth"], ["Gemini", "Text cleanup"], ["Text-to-SQL", "Admin search"]],
    pts: ["Informal complaints are rewritten into formal text before saving", "Admins ask questions in English and get SQL results", "Spring Security and JWT for role-based access", "Spring Boot, React.js and MySQL"],
    features: ["Anonymous submissions", "AI text cleanup", "Text-to-SQL admin search", "Role-based access (4 roles)"],
    schema: "software", category: "BusinessApplication", os: "Web",
  },
];


export const SERVICE_PAGES = [
  { slug: "product-engineering", i: Layers, n: "Product Engineering", d: "Design, build and scale reliable SaaS products, from first MVP to multi-tenant platform.",
    tag: "From first MVP to a platform that scales.",
    intro: "We take a product from a rough idea to a running, multi-tenant SaaS: scoping what matters first, building it in small releases, and shaping the architecture so it keeps working as users and features grow.",
    builds: ["Multi-tenant SaaS platforms with role-based access and per-organization data isolation", "Admin dashboards, billing and subscription flows, onboarding and notifications", "MVPs scoped to the smallest version that real users can actually try", "APIs and integrations (payments, WhatsApp, email, SMS) built to be maintained", "Deployment, monitoring and a release process you can run without us"],
    stack: ["Java", "Spring Boot", "React", "Next.js", "PostgreSQL", "AWS", "Docker"], svc: "product-engineering" },
  { slug: "ai-systems-agents", i: Bot, n: "AI Systems & Agents", d: "Build AI-powered systems and autonomous agents for real-world workflows.",
    tag: "AI that fits into real work, not demos.",
    intro: "We build AI features and agents around a specific job in your operation: answering questions over your data, triaging requests, drafting, classifying, or acting through tools, with guardrails so the output can be trusted.",
    builds: ["LLM-powered assistants and agents that call your tools and APIs", "Natural-language interfaces over your own data (for example text-to-SQL)", "Retrieval and document question-answering on institute, school or business content", "Computer-vision and ML pipelines for domain-specific tasks", "Evaluation, safety checks and human-in-the-loop review for AI output"],
    stack: ["Python", "FastAPI", "Spring AI", "PyTorch", "PostgreSQL", "Docker"], svc: "ai-systems" },
  { slug: "automation", i: Zap, n: "Automation", d: "Turn repetitive work into reliable, scalable workflows.",
    tag: "Less manual follow-up, more done on time.",
    intro: "If your team keeps doing the same copy-paste, reminder or reporting work by hand, we turn it into a workflow that runs on its own and tells you when something needs a human.",
    builds: ["WhatsApp-first automation: reminders, alerts, receipts and answers sent from your own number", "Back-office workflows: fee follow-ups, attendance alerts, approvals and reports", "Scheduled jobs, data syncs and import/export pipelines", "Integrations that connect the tools you already use", "Logging and retries so failures are visible instead of silent"],
    stack: ["Spring Boot", "Python", "PostgreSQL", "Docker", "AWS"], svc: "automation" },
  { slug: "software-engineering", i: Code2, n: "Software Engineering", d: "Design and build robust, scalable software products.",
    tag: "Custom software, built to be maintained.",
    intro: "Custom web, mobile and full-stack applications written cleanly and documented enough that another developer can pick them up. We work in Java and Spring Boot on the backend, and React, Next.js or Flutter on the front end.",
    builds: ["Full-stack web applications with clean, versioned APIs", "Cross-platform mobile apps, including offline-first apps for low-connectivity use", "Public websites and portals that are fast, accessible and easy to find on search", "Refactoring and stabilising an existing codebase", "Tests, CI and handover documentation"],
    stack: ["Java", "Spring Boot", "React", "Next.js", "Flutter", "PostgreSQL", "Git"], svc: "software-engineering" },
  { slug: "data-intelligence", i: BarChart3, n: "Data & Intelligence", d: "Turn data into insights and decisions that drive growth.",
    tag: "Numbers you can act on.",
    intro: "We help you collect the right data, store it properly and put it in front of the people who decide: dashboards, reports and models that answer actual questions rather than just showing charts.",
    builds: ["Operational dashboards (fees, attendance, sales, usage) that update on their own", "Data modelling and clean pipelines into PostgreSQL, MySQL or MongoDB", "Reports exported on a schedule, in the format your team already uses", "Forecasting and classification models where the data justifies them", "Data quality checks so wrong numbers are caught early"],
    stack: ["Python", "PostgreSQL", "MySQL", "MongoDB", "PyTorch"], svc: "data" },
  { slug: "consulting-rnd", i: Box, n: "Consulting & R&D", d: "Research, prototype and validate new ideas before you commit to building them.",
    tag: "Find out if it works before you build all of it.",
    intro: "Before committing to a full build, we can research the problem, prototype the risky part and tell you honestly what it would take, including when the answer is that it is not worth building.",
    builds: ["Feasibility studies and technical risk assessments", "Clickable or working prototypes of the riskiest idea", "Architecture and technology-choice reviews", "AI feasibility checks: is the data good enough, is the accuracy acceptable", "A written plan with scope, phases and a realistic estimate"],
    stack: ["Python", "React", "Next.js", "Spring Boot", "PostgreSQL"], svc: "consulting" },
];

export const SERVICES = SERVICE_PAGES.map((s) => [s.i, s.n, s.d]);

/* the four cards shown on the home page, each linking to its own page */
export const HOME_SERVICES = ["ai-systems-agents", "automation", "software-engineering", "data-intelligence"]
  .map((slug) => SERVICE_PAGES.find((s) => s.slug === slug)).map((s) => [s.i, s.n, s.d, s.slug]);

export const STEPS = [
  ["Discover", "Understand the problem, users and real needs."], ["Design", "Shape the solution with clarity and intent."],
  ["Build", "Develop, test and iterate quickly."], ["Scale", "Deploy, monitor and grow with confidence."],
];

/* Team */
export const TEAM = [
  {
    slug: "tushar-upadhyay", n: "Tushar Upadhyay", r: "Co-founder & AI/ML Lead", s: "Python and backend engineer. Builds AI/ML, LLM tools and computer vision products.", img: "/team/tushar.webp",
    d: "Python and backend engineer. Builds APIs, ML tools and computer vision projects. CausaLog, his log analysis tool, is published on PyPI.",
    t: ["Python", "FastAPI", "PyTorch", "NLP", "LangChain", "PostgreSQL"],
    gh: "https://github.com/TheAutocrat", li: "https://linkedin.com/in/tushar-upadhyay-ai",
    ach: [
      [Package, "CausaLog: explainable log analysis, on PyPI"],
      [FlaskConical, "InspectML: open-source ML evaluation library"],
      [Hand, "Real-time hand gesture recognition (OpenCV, MediaPipe)"],
      [GraduationCap, "B.Tech CSE (Data Science) · RGPV · 2027"],
    ],
  },
  {
    slug: "jatin-mourya", n: "Jatin Mourya", r: "Co-founder & Product Lead", s: "Full-stack developer. Builds SaaS products, leads product and growth.", img: "/team/jatin.webp",
    d: "Java full-stack developer. Builds Spring Boot backends with React frontends, and has worked with Spring AI on content moderation and text-to-SQL search.",
    t: ["Java", "Spring Boot", "Spring AI", "React", "MySQL", "JWT"],
    gh: "https://github.com/jatinmourya24932", li: "https://linkedin.com/in/jatinmourya24932/",
    ach: [
      [Trophy, "Smart India Hackathon — Internal Round Winner"],
      [Award, "Flipkart GRiD 6.0 — National Qualifier"],
      [Briefcase, "Java Full-Stack Intern · Fealty Technologies"],
      [School, "B.Tech CSE · SDITS Khandwa · 2027"],
    ],
  },
];

const T = (n, f, inv) => [`/tech/${f}.svg`, n, inv]; /* logos stay SVG: vector, tiny and crisp at any size */
export const TECH = [
  T("Java", "java"), T("Spring", "spring"), T("React", "react"), T("Next.js", "nextjs", 1), T("Flutter", "flutter"),
  T("Python", "python"), T("FastAPI", "fastapi"), T("PyTorch", "pytorch"), T("scikit-learn", "scikitlearn"), T("PostgreSQL", "postgresql"),
  T("MongoDB", "mongodb"), T("MySQL", "mysql"), T("Node.js", "nodejs"), T("Tailwind", "tailwindcss"), T("Git", "git"),
  T("GitHub", "github", 1), T("AWS", "aws", 1), T("Docker", "docker"), T("Rust", "rust", 1), [null, "More"],
];

export const HOME_TECH = ["React", "Next.js", "Python", "FastAPI", "PostgreSQL", "AWS", "Docker"];

export const REVIEWS = [
  { q: "The Nonentity team understood our requirements deeply and delivered a robust, easy-to-use platform. The product quality and support have been excellent.", n: "Persona English", c: "Client" },
];

export const FAQ = [
  ["What does Nonentity do?", "Nonentity is an independent software studio in Khandwa, Madhya Pradesh, India. We design, build and scale SaaS products, custom software, AI systems and agents, and automation for education, business and growing teams."],
  ["Which products has Nonentity built?", "Campusinit (campusinit.com) for school and institute management, Persona English (personaenglish.in) for spoken English learning, and the Empirical Shiksha Abhiyan website (empiricalshikshaabhiyan.org) for a volunteer-led education initiative. We have also built ShadowSpeak 2.0, an AI-assisted anonymous complaint portal."],
  ["Which technologies do you use?", "Java, Spring Boot and Spring AI on the backend; React, Next.js and Flutter on the front end; Python, FastAPI and PyTorch for AI and machine learning; PostgreSQL, MySQL and MongoDB for data; and AWS, Docker and Git for delivery."],
  ["How do I start a project with Nonentity?", "Email nonentity@campusinit.com with a few lines about the problem, your users and your timeline. We will respond with questions and a suggested way to start."],
];

/* Home-page numbers, as in the design */
export const STATS = [
  [Layers, 3, "", "Products"],
  [Users, 2, "", "Co-founders"],
  [Box, 6, "+", "Core services"],
  [Rocket, 20, "+", "Technologies"],
];
