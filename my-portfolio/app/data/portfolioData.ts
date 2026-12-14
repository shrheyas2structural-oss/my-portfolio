export type SectionId =
  | "home"
  | "about"
  | "portfolio"
  | "service"
  | "news"
  | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
}

export interface SkillBar {
  name: string;
  level: number;
  detail: string;
}

export interface CompetencyRing {
  name: string;
  percentage: number;
  subtitle: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export type PortfolioCategory =
  | "All"
  | "Architecture"
  | "Android & Compose"
  | "IoT / BLE & C++"
  | "Full-Stack & AI";

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  clientContext: string;
  year: string;
  image: string;
  summary: string;
  problem: string;
  architectureSolution: string;
  layers: {
    layer: string;
    details: string;
  }[];
  outcomes: string[];
  stack: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  technologies: string[];
  icon: "architecture" | "android" | "cross" | "cloud" | "security" | "ai";
}

export interface InsightArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "service", label: "Services" },
  { id: "news", label: "Insights" },
  { id: "contact", label: "Contact" },
];

export const PROFILE = {
  brandShort: "MAEKESH.",
  firstName: "MAEKESHNATHAN",
  lastName: "SHUNMUGAM KUPPAN",
  fullName: "Maekeshnathan Shunmugam Kuppan",
  headlineRoles: [
    "Senior Android Engineer",
    "Mobile Solutions Architect",
    "Android Full-Stack & AI Lead",
  ],
  tagline: "Senior Android Engineer | Mobile Architect | Android Full-Stack",
  location: "Chennai, Bangalore IN",
  phone: "+91-9790177839",
  email: "maekesh3011@yahoo.com",
  experienceYears: "9+ Years",
  architectureYears: "2+ Years Leading Architecture",
  visaStatus: "Schengen Visa (Valid until 2028)",
  languagesSpoken: "English, French (DELF A2), Tamil",
  bioParagraphs: [
    "Senior Android Engineer and Mobile Architect with 9+ years of experience in software development, Android application development, mobile architecture, API integration, backend services, testing, performance optimization, and cloud-integrated applications.",
    "Over 2+ years leading enterprise mobile architecture initiatives — defining scalable architectures, establishing engineering standards, driving technical strategy, and mentoring engineering teams. Strong hands-on expertise across Kotlin, Java, Android SDK, Jetpack Compose, MVVM/MVI/Clean Architecture, Node.js, MongoDB, AWS, Firebase, CI/CD, JUnit, Espresso, and Agile delivery.",
  ],
  quickInfo: [
    { label: "Name", value: "Maekeshnathan S. K." },
    { label: "Role", value: "Mobile Architect & Lead" },
    { label: "Location", value: "Chennai, Bangalore IN" },
    { label: "Phone", value: "+91-9790177839" },
    { label: "Email", value: "maekesh3011@yahoo.com" },
    { label: "Experience", value: "9+ Years (2+ Yrs Arch)" },
    { label: "Mobility", value: "Schengen Visa (2028)" },
    { label: "Languages", value: "English, French (A2)" },
  ],
  aiModernEngineering: [
    "LLM-assisted software development and AI coding workflows for accelerating code generation, refactoring, documentation, test creation, and developer productivity.",
    "Familiarity with agentic AI concepts, AI-assisted development workflows, and integrating LLM capabilities into modern software engineering practices.",
    "Strong enthusiasm for adopting agentic AI coding frameworks and automated developer workflows to improve engineering velocity, code quality, and delivery efficiency.",
  ],
  certifications: [
    "CCNA Certification",
    "Android, Java, C++ Certification – NIIT",
    "DELF A2 (French Language)",
    "TOGAF (In Progress)",
    "AWS & GCP Architect Associate (In Progress)",
  ],
  additionalInfo: [
    "Schengen Visa (Valid until 2028)",
    "Experience working with international clients and teams",
    "Strong problem-solving and analytical skills",
  ],
};

export const SKILL_BARS: SkillBar[] = [
  {
    name: "Kotlin, Java & Jetpack Compose",
    level: 95,
    detail: "Coroutines, Flow, ViewModel, LiveData, Room, WorkManager",
  },
  {
    name: "Mobile Architecture (MVVM / MVI / Clean / Modular)",
    level: 94,
    detail: "Multi-level modular apps, Redux, MVP, event-trigger architecture",
  },
  {
    name: "DI, Security & Testing (Hilt / Jetpack Security / JUnit)",
    level: 90,
    detail: "Dagger2, Koin, encryption/decryption, Espresso, Optimizely A/B",
  },
  {
    name: "Backend, Cloud & Full-Stack (Node.js / AWS / Firebase)",
    level: 85,
    detail: "REST APIs, Retrofit, MongoDB, MySQL, SQLite, CI/CD",
  },
  {
    name: "Cross-Platform & Native (React Native / Flutter / C++)",
    level: 82,
    detail: "BLE companion workflows, Kotlin/Java to native C++ JNI",
  },
];

export const COMPETENCY_RINGS: CompetencyRing[] = [
  {
    name: "Enterprise Architecture",
    percentage: 95,
    subtitle: "Standards, governance & frameworks",
  },
  {
    name: "Modularization & Scale",
    percentage: 92,
    subtitle: "~30% UI responsiveness lift",
  },
  {
    name: "IoT / BLE & Native C++",
    percentage: 86,
    subtitle: "Discovery, pairing & JNI bridges",
  },
  {
    name: "AI / LLM Dev Workflows",
    percentage: 88,
    subtitle: "Agentic concepts & velocity tooling",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Kotlin", "Java", "JavaScript", "C", "C++"],
  },
  {
    category: "Frameworks & Android",
    items: [
      "Android SDK",
      "Jetpack Compose",
      "ViewModel",
      "LiveData",
      "Room",
      "WorkManager",
      "Coroutines",
      "Flow",
    ],
  },
  {
    category: "Architecture",
    items: [
      "MVVM",
      "MVI",
      "Clean Architecture",
      "Redux Architecture",
      "MVP",
      "Multi-Level Modular",
      "Event-Trigger Architecture",
    ],
  },
  {
    category: "Cross-Platform",
    items: ["React Native", "Flutter"],
  },
  {
    category: "Dependency Injection",
    items: ["Hilt", "Dagger2", "Koin"],
  },
  {
    category: "Databases",
    items: ["SQLite", "MySQL", "MongoDB"],
  },
  {
    category: "Cloud & Backend",
    items: [
      "Firebase",
      "AWS (Architect Assoc. In Progress)",
      "REST APIs",
      "Node.js",
      "Retrofit",
    ],
  },
  {
    category: "Testing & Experimentation",
    items: ["JUnit", "Espresso", "Unit Testing", "UI Testing", "A/B Testing", "Optimizely SDK"],
  },
  {
    category: "DevOps, Security & AI",
    items: [
      "GIT",
      "SVN",
      "JIRA",
      "CI/CD",
      "Agile / Scrum",
      "Jetpack Security",
      "LLM-Assisted Dev",
      "Agentic AI Workflows",
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: "Oct 2026 – Present",
    company: "Tata Consultant Services Pvt. Ltd.",
    role: "Assistant Consultant",
    highlights: [
      "Designed and implemented enterprise-scale mobile architecture supporting multiple business applications, ensuring scalability, maintainability, reliability, performance, and long-term extensibility.",
      "Defined and established mobile architecture standards, coding guidelines, reusable engineering frameworks, and development best practices across multiple mobile initiatives.",
    ],
    tags: ["Enterprise Architecture", "Standards & Governance", "Reusable Frameworks"],
  },
  {
    period: "April 2022 – July 2026",
    company: "Capgemini India Pvt. Ltd.",
    role: "Senior Consultant",
    highlights: [
      "Designed enterprise-scale mobile architecture supporting multiple business applications focused on scalability, maintainability, reliability, and performance.",
      "Led migration from monolithic applications to modular architecture, improving maintainability and enabling scalable feature development.",
      "Designed and developed scalable Android applications using Kotlin, Jetpack Compose, and Redux Architecture, improving application responsiveness by approximately 30%.",
      "Implemented A/B testing strategies using Optimizely SDK, improving feature adoption and user engagement by approximately 20%.",
      "Designed secure Android modules for data encryption/decryption using Jetpack Security libraries and implemented JUnit & Espresso unit/UI testing.",
      "Collaborated closely with Product Managers, UX teams, Backend Architects, and Security teams while ensuring high availability through robust fallback mechanisms.",
    ],
    tags: ["Kotlin", "Jetpack Compose", "Modular / Redux", "Optimizely SDK", "Jetpack Security"],
  },
  {
    period: "April 2021 – March 2022",
    company: "Ivy Mobility Pvt. Ltd.",
    role: "Senior Software Engineer",
    highlights: [
      "Designed and implemented Android applications using MVVM architecture.",
      "Led architectural decisions and contributed to product design and scalability.",
      "Improved database performance with optimized SQLite queries and collaborated closely with QA and product teams.",
    ],
    tags: ["MVVM", "SQLite Optimization", "Product Architecture"],
  },
  {
    period: "Oct 2018 – March 2021",
    company: "Twilight IT Solutions Pvt. Ltd.",
    role: "Senior Software Engineer",
    highlights: [
      "Designed Android companion application architecture for connected devices using BLE.",
      "Implemented device discovery, pairing, connection management, and communication workflows.",
      "Built reusable Kotlin components for managing device connection states and bridged Kotlin/Java with native C++ layers.",
    ],
    tags: ["BLE", "Kotlin", "Native C++ / JNI", "IoT Companion"],
  },
  {
    period: "July 2016 – Sept 2018",
    company: "Manureva Digital Solutions",
    role: "Junior Engineer",
    highlights: [
      "Designed and deployed Android applications using MVP architecture.",
      "Built RESTful APIs using Node.js and MongoDB and improved application security and performance.",
      "Worked in Agile teams with CI/CD and collaboration workflows.",
    ],
    tags: ["MVP", "Node.js", "MongoDB", "REST APIs"],
  },
  {
    period: "July 2014 – June 2016",
    company: "E-Cruitment Solutions",
    role: "Network Engineer",
    highlights: [
      "Developed network protocols and routing algorithms (TCP/IP, OSI layers).",
      "Worked with NS2 simulator using TCL and C++ and implemented secure communication and mobile networking concepts.",
    ],
    tags: ["TCP/IP", "C++", "NS2 / TCL", "Secure Networking"],
  },
  {
    period: "Dec 2012 – Sept 2013",
    company: "R|E|D Technologies France",
    role: "Telecom Engineer",
    highlights: [
      "Developed telecom LSA solutions using C/C++.",
      "Worked on spectrum sharing and cognitive radio technologies and built socket-based communication systems.",
    ],
    tags: ["C / C++", "Telecom LSA", "Socket Systems", "France"],
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    period: "Sept 2011 – Oct 2013",
    degree: "Master of Science – Electronics & Telecommunication",
    institution: "Institut Supérieur d'Electronique de Paris (ISEP), France",
  },
  {
    period: "Aug 2006 – Nov 2010",
    degree: "Bachelor of Engineering – Electronics & Communication",
    institution: "Krishnaswamy College of Engineering and Technologies, ANNA University",
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Architecture",
  "Android & Compose",
  "IoT / BLE & C++",
  "Full-Stack & AI",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "modular-enterprise-platform",
    title: "Enterprise Multi-App Modular Mobile Platform",
    category: "Architecture",
    clientContext: "Enterprise Consulting (TCS / Capgemini)",
    year: "2022 – Present",
    image: "/images/project-modular.jpg",
    summary:
      "Monolith-to-modular Android transformation with reusable engineering frameworks, Jetpack Compose, and unidirectional Redux/MVI state flow.",
    problem:
      "Multiple enterprise business applications shared duplicated codebases, tight coupling, slow Gradle builds, and inconsistent UI/UX responsiveness.",
    architectureSolution:
      "Architected a multi-module Clean + Redux/MVI platform with isolated core networking, design-system, analytics, and feature modules backed by strict architectural governance.",
    layers: [
      {
        layer: "Presentation Layer",
        details: "Jetpack Compose UI, unidirectional state reducers, ViewModel + StateFlow",
      },
      {
        layer: "Domain & Event Layer",
        details: "Pure Kotlin use cases, event-trigger architecture, Hilt dependency graph",
      },
      {
        layer: "Core & Data Layer",
        details: "Shared Retrofit/OkHttp core, Room persistence, resilient error fallback policies",
      },
    ],
    outcomes: [
      "Improved application UI responsiveness by ~30% across core journeys",
      "Enabled parallel feature squad delivery across multiple business apps",
      "Standardized coding guidelines and reusable engineering frameworks",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Redux / MVI", "Clean Architecture", "Hilt", "Coroutines"],
  },
  {
    id: "zero-trust-mobile-security",
    title: "Jetpack Security & Encrypted Persistence Module",
    category: "Android & Compose",
    clientContext: "Enterprise Mobile Security Initiative",
    year: "2023 – 2025",
    image: "/images/project-modular.jpg",
    summary:
      "Reusable encrypted storage and cryptographic module built with Jetpack Security and verified by automated JUnit & Espresso suites.",
    problem:
      "Enterprise mobile applications required uniform protection of sensitive local tokens, user payloads, and offline caches to pass strict security audits.",
    architectureSolution:
      "Designed a standalone security library module encapsulating hardware-backed MasterKey management, EncryptedSharedPreferences, and encrypted file/payload streams with automated test coverage.",
    layers: [
      {
        layer: "Key Management",
        details: "Android Keystore-backed MasterKey policies with key rotation safeguards",
      },
      {
        layer: "Crypto Abstraction",
        details: "Jetpack Security AES-GCM encryption/decryption wrapper exposed via clean interfaces",
      },
      {
        layer: "Verification Gate",
        details: "JUnit unit tests, Espresso UI verification, and CI/CD security checks",
      },
    ],
    outcomes: [
      "Unified data encryption/decryption standards across enterprise mobile apps",
      "Improved release confidence via automated JUnit & Espresso pipelines",
      "Aligned mobile storage posture with enterprise Security & Backend Architects",
    ],
    stack: ["Kotlin", "Jetpack Security", "JUnit", "Espresso", "CI/CD", "Hilt"],
  },
  {
    id: "optimizely-experimentation-engine",
    title: "Optimizely A/B Experimentation & Resilience Core",
    category: "Architecture",
    clientContext: "High-Scale Consumer & Enterprise Android",
    year: "2023 – 2026",
    image: "/images/project-ai.jpg",
    summary:
      "Feature-flagging, real-time A/B experimentation engine, and deterministic fallback architecture boosting engagement by ~20%.",
    problem:
      "Product teams needed controlled rollouts and measurable feature experiments without risking app crashes or degraded user flows during network outages.",
    architectureSolution:
      "Integrated Optimizely SDK behind an abstracted Experimentation Gateway with cached local flag defaults, telemetry hooks, and graceful degradation fallbacks.",
    layers: [
      {
        layer: "Experimentation Gateway",
        details: "Optimizely SDK wrapper decoupling feature flags from UI components",
      },
      {
        layer: "Resilience & Fallback",
        details: "Offline-safe default configs, retry backoff, and non-blocking initialization",
      },
      {
        layer: "Telemetry & Analytics",
        details: "Conversion event tracking aligned with Product and UX squads",
      },
    ],
    outcomes: [
      "Improved feature adoption and user engagement by ~20%",
      "Eliminated single-point failure risks during remote config outages",
      "Empowered Product Managers with rapid, safe hypothesis validation",
    ],
    stack: ["Optimizely SDK", "Kotlin", "Flow", "WorkManager", "CI/CD", "Analytics"],
  },
  {
    id: "ble-companion-native-cpp",
    title: "BLE Connected Device Companion & Native C++ Bridge",
    category: "IoT / BLE & C++",
    clientContext: "Connected Hardware Platform (Twilight IT)",
    year: "2018 – 2021",
    image: "/images/project-ble.jpg",
    summary:
      "Robust Android BLE companion architecture managing device discovery, pairing, connection state machines, and native C++ JNI processing.",
    problem:
      "Hardware devices required deterministic Bluetooth Low Energy handshakes, background reconnection handling, and low-latency protocol framing in C++.",
    architectureSolution:
      "Built a finite-state-machine BLE engine in reusable Kotlin components paired with a clean JNI boundary communicating directly with native C/C++ protocol layers.",
    layers: [
      {
        layer: "Kotlin State Machine",
        details: "Reusable BLE discovery, bonding, GATT queue, and lifecycle recovery components",
      },
      {
        layer: "JNI Bridge",
        details: "Thread-safe Kotlin/Java to native C++ packet marshalling",
      },
      {
        layer: "Native C++ Core",
        details: "Low-level frame encoding, checksum verification, and socket/radio diagnostics",
      },
    ],
    outcomes: [
      "Delivered reliable multi-device pairing and connection state management",
      "Created reusable Kotlin BLE modules adopted across companion workflows",
      "Seamlessly bridged high-level Android UI with native C++ performance",
    ],
    stack: ["Kotlin", "Java", "Android BLE", "C++", "JNI", "State Machines"],
  },
  {
    id: "offline-first-mvvm-sqlite",
    title: "High-Throughput MVVM Field App & SQLite Engine",
    category: "Android & Compose",
    clientContext: "Enterprise Field Mobility (Ivy Mobility)",
    year: "2021 – 2022",
    image: "/images/project-modular.jpg",
    summary:
      "Offline-capable MVVM Android platform engineered with tuned SQLite query plans for rapid field operations.",
    problem:
      "Large product catalogs and transactional sync workloads caused UI lag and slow local lookups on field-force Android devices.",
    architectureSolution:
      "Structured a clean MVVM architecture with reactive LiveData/ViewModel bindings, indexed SQLite query optimization, and batched background synchronization.",
    layers: [
      {
        layer: "MVVM Presentation",
        details: "Lifecycle-aware ViewModels, reactive state streams, clean view bindings",
      },
      {
        layer: "Repository & Sync",
        details: "Conflict-aware offline queue and REST API sync orchestration",
      },
      {
        layer: "SQLite Storage",
        details: "Composite indexing, query profiling, and transaction batching",
      },
    ],
    outcomes: [
      "Significantly improved local database read/write throughput",
      "Delivered maintainable, testable codebase in close partnership with QA",
      "Increased reliability for field users in low-connectivity zones",
    ],
    stack: ["Kotlin", "Java", "MVVM", "SQLite", "LiveData", "ViewModel"],
  },
  {
    id: "fullstack-node-ai-workflows",
    title: "Android Full-Stack Services & Agentic AI Dev Workflows",
    category: "Full-Stack & AI",
    clientContext: "End-to-End Mobile + Cloud & Modern AI Engineering",
    year: "2016 – Present",
    image: "/images/project-ai.jpg",
    summary:
      "End-to-end Android clients powered by Node.js, MongoDB, AWS & Firebase backends, accelerated by LLM-assisted and agentic coding workflows.",
    problem:
      "Modern mobile delivery demands cohesive API design from database to UI alongside faster code generation, refactoring, and automated test authoring.",
    architectureSolution:
      "Combined RESTful Node.js + MongoDB/Firebase cloud services with Retrofit/Compose Android clients, augmented by structured LLM prompts and agentic developer workflows.",
    layers: [
      {
        layer: "Mobile Client",
        details: "Kotlin / Cross-platform (React Native / Flutter) consuming typed REST contracts",
      },
      {
        layer: "Cloud & API Layer",
        details: "Node.js services, MongoDB schemas, Firebase real-time sync, AWS infrastructure",
      },
      {
        layer: "AI Engineering Pipeline",
        details: "LLM-assisted scaffolding, automated unit test generation & refactoring workflows",
      },
    ],
    outcomes: [
      "End-to-end ownership from REST API & MongoDB design to Play-ready Android UI",
      "Accelerated documentation, test coverage, and refactoring velocity via LLM workflows",
      "Bridges mobile engineering with cloud-native scalability",
    ],
    stack: ["Node.js", "MongoDB", "AWS", "Firebase", "Retrofit", "React Native", "Agentic AI"],
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: "01",
    title: "Enterprise Mobile Architecture",
    shortDescription:
      "Scalable multi-module blueprints, architecture standards, and monolith-to-modular migrations for multi-app ecosystems.",
    fullDescription:
      "Defining long-term technical strategy, clean module boundaries, MVVM/MVI/Clean/Redux patterns, and reusable engineering frameworks that empower multiple mobile teams to ship reliably at enterprise scale.",
    deliverables: [
      "Multi-module architecture blueprints & dependency governance",
      "Monolith-to-modular migration roadmaps",
      "Engineering standards, code review checklists & reusable core SDKs",
      "Technical mentorship and cross-team alignment with Backend & Security",
    ],
    technologies: ["Clean Architecture", "MVI / MVVM / Redux", "Multi-Module Gradle", "TOGAF Principles"],
    icon: "architecture",
  },
  {
    number: "02",
    title: "Native Android & Jetpack Compose",
    shortDescription:
      "High-performance Kotlin applications crafted with Jetpack Compose, Coroutines, Flow, and Hilt/Dagger2.",
    fullDescription:
      "End-to-end native Android engineering focused on fluid 60/120fps UI responsiveness, reactive state management, offline persistence with Room/SQLite, and resilient background work with WorkManager.",
    deliverables: [
      "Declarative Jetpack Compose UI systems & state management",
      "Reactive data pipelines using Coroutines & Kotlin Flow",
      "Dependency injection graphs using Hilt, Dagger2, or Koin",
      "Performance profiling and ~30% responsiveness optimizations",
    ],
    technologies: ["Kotlin", "Jetpack Compose", "Coroutines & Flow", "Hilt / Dagger2 / Koin", "Room"],
    icon: "android",
  },
  {
    number: "03",
    title: "Cross-Platform & Connected IoT / BLE",
    shortDescription:
      "React Native & Flutter apps alongside Bluetooth Low Energy (BLE) companion platforms and native C++ JNI layers.",
    fullDescription:
      "From shared cross-platform experiences in React Native and Flutter to specialized hardware companion apps handling BLE discovery, pairing, GATT state machines, and native C/C++ integration.",
    deliverables: [
      "Cross-platform mobile delivery with React Native & Flutter",
      "BLE device discovery, bonding, and resilient connection state engines",
      "Kotlin/Java to C++ JNI native performance bridges",
      "Low-level socket & protocol diagnostics",
    ],
    technologies: ["React Native", "Flutter", "Android BLE", "C / C++", "JNI"],
    icon: "cross",
  },
  {
    number: "04",
    title: "Cloud, Backend & Full-Stack APIs",
    shortDescription:
      "Cohesive mobile-to-cloud architectures powered by Node.js, MongoDB, Firebase, AWS, and typed Retrofit APIs.",
    fullDescription:
      "Designing contract-first REST APIs, database schemas, and cloud integrations that keep mobile clients thin, predictable, offline-resilient, and easy to evolve.",
    deliverables: [
      "RESTful API design & implementation with Node.js and MongoDB",
      "Cloud integration with Firebase and AWS services",
      "Offline-first sync & SQLite/MySQL data modeling",
      "End-to-end error handling and graceful fallback policies",
    ],
    technologies: ["Node.js", "MongoDB", "AWS", "Firebase", "Retrofit", "MySQL / SQLite"],
    icon: "cloud",
  },
  {
    number: "05",
    title: "Security, Testing & Experimentation",
    shortDescription:
      "Zero-trust mobile encryption via Jetpack Security, automated JUnit/Espresso suites, CI/CD, and Optimizely A/B testing.",
    fullDescription:
      "Baking quality and compliance into every commit through hardware-backed data encryption, deterministic unit/UI test suites, CI/CD automation, and data-driven Optimizely experimentation.",
    deliverables: [
      "Jetpack Security encryption/decryption modules",
      "Automated JUnit unit tests & Espresso UI test pipelines",
      "Optimizely SDK A/B testing & feature rollout strategies",
      "CI/CD build & release automation with GIT & JIRA",
    ],
    technologies: ["Jetpack Security", "JUnit", "Espresso", "Optimizely SDK", "CI/CD"],
    icon: "security",
  },
  {
    number: "06",
    title: "AI / LLM Engineering Workflows",
    shortDescription:
      "Integrating LLM-assisted development, agentic AI concepts, and automated workflows to boost team velocity.",
    fullDescription:
      "Modernizing mobile engineering teams with structured LLM-assisted code generation, automated test authoring, documentation pipelines, and agentic developer workflows that raise quality without sacrificing architectural rigor.",
    deliverables: [
      "LLM-assisted refactoring, boilerplate & unit test generation workflows",
      "Agentic AI concepts applied to developer productivity",
      "Automated code review & documentation helpers",
      "Guardrailed AI adoption aligned with enterprise architecture standards",
    ],
    technologies: ["LLM Workflows", "Agentic AI Concepts", "Automated Testing", "Developer Velocity"],
    icon: "ai",
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: "monolith-to-modular",
    title: "Migrating Monolithic Android Apps to Scalable Modular Architecture",
    date: "November 2026",
    category: "Architecture",
    readTime: "5 min read",
    image: "/images/project-modular.jpg",
    excerpt:
      "Practical patterns for breaking tight coupling in enterprise Android codebases using Clean Architecture, Compose, and Redux/MVI.",
    content: [
      "As enterprise mobile teams grow beyond a handful of engineers, monolithic app modules quickly turn into bottlenecks: build times spike, merge conflicts multiply, and regression surface area expands with every sprint.",
      "Drawing from enterprise migrations supporting multiple business applications, the cleanest path forward is strangler-fig modularization: first isolating core networking, security (Jetpack Security), and design-system primitives before extracting vertical feature modules.",
      "Pairing modular boundaries with Kotlin, Jetpack Compose, and predictable unidirectional state (Redux / MVI) improved UI responsiveness by roughly 30% while giving product squads independent ownership of their feature lifecycles.",
    ],
    keyTakeaways: [
      "Decouple feature modules via thin navigation & domain interfaces",
      "Centralize cross-cutting concerns: auth, crypto, logging, and fallback policies",
      "Enforce dependency direction rules in CI so cycles never creep back in",
    ],
  },
  {
    id: "jetpack-security-resilience",
    title: "Designing Zero-Trust Mobile Modules with Jetpack Security & Fallbacks",
    date: "September 2026",
    category: "Security & Quality",
    readTime: "4 min read",
    image: "/images/project-ble.jpg",
    excerpt:
      "How to build reusable encryption/decryption abstractions alongside deterministic JUnit, Espresso, and fallback safety nets.",
    content: [
      "Enterprise mobile applications handle sensitive tokens, customer records, and offline caches. Ad-hoc encryption helpers scattered across features create audit risk and subtle Keystore edge cases.",
      "By encapsulating MasterKey provisioning and AES-GCM payload encryption inside a dedicated Jetpack Security module, every business app inherits vetted cryptography without duplicating low-level boilerplate.",
      "Equally critical is operational resilience: pairing encrypted persistence with deterministic fallback mechanisms and automated JUnit + Espresso verification guarantees high availability even when downstream APIs degrade.",
    ],
    keyTakeaways: [
      "Keep cryptographic primitives behind a single audited module interface",
      "Handle Keystore invalidation gracefully with controlled recovery flows",
      "Automate regression checks via JUnit and Espresso on every CI run",
    ],
  },
  {
    id: "agentic-ai-mobile-workflows",
    title: "Accelerating Mobile Delivery with Agentic AI & LLM Workflows",
    date: "August 2026",
    category: "AI / LLM Engineering",
    readTime: "4 min read",
    image: "/images/project-ai.jpg",
    excerpt:
      "Applying LLM-assisted code generation, test scaffolding, and agentic concepts within strict enterprise architecture guardrails.",
    content: [
      "AI-assisted development delivers its highest return when paired with strong architectural standards. Clear module contracts, MVI state definitions, and Clean interfaces give LLMs unambiguous context to generate accurate Kotlin and test code.",
      "Across modern mobile teams, LLM workflows shine in accelerating boilerplate-heavy tasks: generating exhaustive JUnit edge-case tests, drafting architecture decision records, refactoring legacy Java/MVP screens to Kotlin/Compose, and keeping documentation synchronized.",
      "Combining agentic AI concepts with automated CI/CD gates turns AI from a novelty into a repeatable multiplier for engineering velocity and delivery confidence.",
    ],
    keyTakeaways: [
      "Strong Clean/Modular boundaries dramatically improve LLM code accuracy",
      "Use AI workflows heavily for JUnit/Espresso test expansion and refactoring",
      "Always pair AI-generated output with static analysis, architecture rules & human review",
    ],
  },
  {
    id: "optimizely-ab-testing-mobile",
    title: "Data-Driven Feature Rollouts with Optimizely SDK on Android",
    date: "June 2026",
    category: "Product Engineering",
    readTime: "4 min read",
    image: "/images/project-modular.jpg",
    excerpt:
      "How structured mobile A/B experimentation drove a ~20% lift in feature adoption and user engagement without compromising stability.",
    content: [
      "Shipping features blindly wastes engineering cycles. Embedding an experimentation mindset directly into mobile architecture allows Product, UX, and Engineering teams to validate hypotheses with real user telemetry.",
      "By wrapping Optimizely SDK behind a clean feature-flag abstraction with safe offline defaults, teams can toggle variations dynamically without forcing Play Store hotfixes.",
      "In enterprise production apps, disciplined A/B testing strategies contributed to roughly 20% higher feature adoption and engagement while maintaining rock-solid crash-free sessions.",
    ],
    keyTakeaways: [
      "Abstract third-party SDKs behind internal Experimentation interfaces",
      "Always ship deterministic local fallback values for offline cold starts",
      "Align variant metrics upfront with Product Managers and UX teams",
    ],
  },
];
