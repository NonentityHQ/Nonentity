import {
  Code2, Users, Building2, Rocket, Layers, Bot, Zap, BarChart3, Box, GraduationCap,
  BookOpen, Globe, ShieldCheck, Coffee, Leaf, Atom, Terminal, Database, Cloud, Container,
  MoreHorizontal, Wind, Trophy, Award, Briefcase, School, Package, FlaskConical, Hand,
} from "lucide-react";

/* [label, href, section-id used by the scroll-spy (home page only)] */
export const NAV = [
  ["Home", "/", "home"], ["Services", "/#services", "services"], ["Work", "/#work", "work"],
  ["About", "/#about", "about"], ["Team", "/#team", "team"], ["Blog", "/blog", null], ["Contact", "/#contact", "contact"],
];

export const PROJECTS = [
  {
    id: "campusinit", n: "Campusinit", i: GraduationCap, url: "https://campusinit.com", host: "campusinit.com",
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
    id: "persona", n: "Persona English", i: BookOpen, url: "https://personaenglish.in", host: "personaenglish.in",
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
    id: "empirical", n: "Empirical Shiksha", i: Globe, url: "https://empiricalshikshaabhiyan.org", host: "empiricalshikshaabhiyan.org",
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
    id: "shadowspeak", n: "ShadowSpeak 2.0", i: ShieldCheck, url: "https://complaint-portal-2.vercel.app/", host: "complaint-portal-2.vercel.app",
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

export const SERVICES = [
  [Layers, "Product Engineering", "Design, build and scale reliable SaaS products, from first MVP to multi-tenant platform."],
  [Bot, "AI Systems & Agents", "Custom AI solutions, LLM agents and intelligent workflows built around real operations."],
  [Zap, "Automation", "WhatsApp, workflow and back-office automation that removes repetitive work."],
  [Code2, "Software Development", "Custom web, mobile and full-stack applications in Java, Spring Boot, React and Next.js."],
  [BarChart3, "Data & Intelligence", "Dashboards, analytics and machine learning that turn data into decisions."],
  [Box, "Consulting & R&D", "Research, prototype and validate new ideas before you commit to building them."],
];

export const STEPS = [
  ["Discover", "Understand the problem, users and real needs."], ["Design", "Shape the solution with clarity and intent."],
  ["Build", "Develop, test and iterate quickly."], ["Scale", "Deploy, monitor and grow with confidence."],
];

/* Team */
export const TEAM = [
  {
    n: "Tushar Upadhyay", r: "Co-Founder & AI/Backend Lead", img: "/team/tushar.webp",
    d: "Python and backend engineer. Builds APIs, ML tools and computer vision projects. CausaLog, his log analysis tool, is published on PyPI.",
    t: ["Python", "FastAPI", "PyTorch", "NLP", "LangChain", "PostgreSQL"],
    gh: "https://github.com/TheAutocrat", li: "https://linkedin.com/in/tusharupadhyay-ai",
    ach: [
      [Package, "CausaLog: explainable log analysis, on PyPI"],
      [FlaskConical, "InspectML: open-source ML evaluation library"],
      [Hand, "Real-time hand gesture recognition (OpenCV, MediaPipe)"],
      [GraduationCap, "B.Tech CSE (Data Science) · RGPV · 2027"],
    ],
  },
  {
    n: "Jatin Mourya", r: "Co-Founder & Full-Stack Lead", img: "/team/jatin.webp",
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

export const REVIEWS = [
  { q: "The Nonentity team understood our requirements deeply and delivered a robust, easy-to-use platform. The product quality and support have been excellent.", n: "Persona English", c: "Client · Education" },
];

export const FAQ = [
  ["What does Nonentity do?", "Nonentity is an independent software studio in Khandwa, Madhya Pradesh, India. We design, build and scale SaaS products, custom software, AI systems and agents, and automation for education, business and growing teams."],
  ["What is Campusinit?", "Campusinit is a school ERP and campus management system built by Nonentity. Fees, attendance, academics and parent communication live in one platform, and alerts, reminders and answers reach parents on the institute’s own WhatsApp number — parents do not need to install an app."],
  ["Which products has Nonentity built?", "Campusinit (campusinit.com) for school and institute management, Persona English (personaenglish.in) for spoken English learning, the Empirical Shiksha Abhiyan website (empiricalshikshaabhiyan.org) for a volunteer-led education initiative, and ShadowSpeak 2.0, an AI-assisted anonymous complaint portal."],
  ["Which technologies does Nonentity use?", "Java, Spring Boot and Spring AI on the backend; React, Next.js and Flutter on the front end; Python, FastAPI and PyTorch for AI and machine learning; PostgreSQL, MySQL and MongoDB for data; and AWS, Docker and Git for delivery."],
  ["Can Nonentity build custom software or AI automation for my business?", "Yes. We take projects from discovery and design through build and scale — custom web and mobile applications, LLM-powered agents, WhatsApp and workflow automation, dashboards and data tools. Write to us with a short brief and we will reply with a plan."],
  ["Who founded Nonentity?", "Nonentity was founded by Tushar Upadhyay (Co-Founder, AI and backend lead) and Jatin Mourya (Co-Founder, full-stack lead)."],
  ["How do I start a project with Nonentity?", "Email hello@nonentity.dev with a few lines about the problem, your users and your timeline. We will respond with questions and a suggested way to start."],
];

/* Home-page numbers are derived from the data above — they can never drift from reality. */
export const STATS = [
  [Code2, PROJECTS.length, "", "Products & projects built"],
  [Users, TEAM.length, "", "Co-founders"],
  [Layers, SERVICES.length, "", "Core services"],
  [Rocket, TECH.filter((t) => t[0]).length, "", "Technologies we build with"],
];
