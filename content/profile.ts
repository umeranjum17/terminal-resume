const englishProfile = {
  name: "Umer Farooq",
  displayName: "UMER FAROOQ",
  role: "Lead Software Engineer",
  focus: "Payments Infrastructure",
  location: "Dubai",
  email: "umeranjum17@gmail.com",
  website: "umer.sh",
  websiteUrl: "https://umer.sh",
  github: "github.com/umeranjum17",
  githubUrl: "https://github.com/umeranjum17",
  linkedin: "linkedin.com/in/umer-farooq-ab8315131",
  linkedinUrl: "https://linkedin.com/in/umer-farooq-ab8315131",
  yearsExperience: "9+",
  currentCompany: "Moment",
  currentTeam: "Foundations",
  locale: "en",
  direction: "ltr",
  // Umami visit analytics. `domains` limits recording to these hosts; an empty `websiteId` loads nothing.
  analytics: {
    scriptUrl: "https://umami.178-104-81-27.sslip.io/script.js",
    websiteId: "5d35d67f-a9a9-4043-8244-8bdb85084aee",
    domains: "umer.sh,www.umer.sh",
  },
  headline:
    "Lead software engineer with 9+ years across fintech, payments infrastructure, travel commerce, and high-leverage product engineering.",
  summary:
    "Strongest in TypeScript, Node.js, NestJS, Next.js, PostgreSQL, BigQuery, event streaming, ledgering, pricing systems, and AI-assisted engineering workflows.",
  highlights: [
    "Lead engineer across payments, ledgering, pricing, reporting, and client-facing fintech infrastructure.",
    "Own event-driven systems processing 1.5M+ events/day across downstream payment services.",
    "Built most of Client Portal Payment Views v1 solo, then led v2 toward event-stream-backed, near-real-time payment visibility.",
    "Drove early AI adoption across engineering, helping teams move from skepticism to practical AI-assisted development workflows.",
    "Strong product-engineering background across TypeScript, Node.js, NestJS, Next.js, PostgreSQL, BigQuery, streaming systems, and Auth0.",
  ],
  experience: [
    {
      company: "Moment",
      location: "Dubai",
      title: "Lead Software Engineer, Foundations",
      dates: "Nov 2023 - Present",
      terminalSummary: "Ledger service, event fabric (1.5M+/day), pricing engine, Client Portal v2",
      bullets: [
        "Lead payments-infrastructure work across ledgering, pricing, reporting, client-facing payment visibility, and downstream event systems.",
        "Designed Moment's ledger service for real-time receipts, P&L, payout obligations, and finance operations workflows.",
        "Own downstream event fabric processing 1.5M+ events/day; built tracing and failure-analysis tooling for payment and event issues.",
        "Built most of Client Portal Payment Views v1 solo, then led v2 toward event-stream-backed, near-real-time dashboards and advanced search.",
        "Designed and built pricing engine with rack rates, partner rules, versioning, gap analysis, and a finops-owned rules UI.",
        "Drove practical AI-assisted development adoption across engineering teams.",
      ],
      webBullets: [
        "Led the design of Moment's ledger service, surfacing receipts, P&L, and payout obligations to finops in real time and replacing manual daily reporting workflows.",
        "Own Moment's downstream event fabric processing 1.5M+ events/day; built tracing and failure-analysis tooling used by teams to debug upstream payment and event issues.",
        "Built most of Client Portal Payment Views v1 solo, starting with BigQuery-backed reporting; later led the v2 evolution into an event-stream architecture with near-real-time dashboards, advanced search across payment rails, and a feature-sliced frontend sized for 5x current volume.",
        "Designed and built Moment's pricing engine, supporting rack rates, partner-specific rules, versioning, and gap analysis; shipped a rules UI that moved pricing operations from engineering to finops.",
        "Built operational dashboards and internal tooling that gave engineering, finops, and support teams clearer visibility into payment state, reconciliation gaps, and downstream failures.",
        "Drove early AI adoption across engineering, evangelizing practical AI-assisted development workflows and helping shift teams from skepticism to active usage.",
      ],
      technologies: [
        "TypeScript",
        "Node.js",
        "NestJS",
        "Next.js",
        "PostgreSQL",
        "MongoDB",
        "BigQuery",
        "Redpanda",
        "SNS/SQS",
        "Auth0",
      ],
      tagColor: "orange",
    },
    {
      company: "Rapyd",
      location: "Dubai",
      title: "Senior Full Stack Engineer",
      dates: "May 2022 - Nov 2023",
      terminalSummary: "Mobile client portal, shared UI library, Moment spin-up hiring",
      bullets: [
        "Built m.rapyd.net, the mobile Client Portal experience for merchant workflows, and contributed to Rapyd's shared UI component library.",
        "Worked across client portals, merchant dashboards, internal tooling, and hiring screens for the Moment spin-up team.",
      ],
      webBullets: [
        "Built m.rapyd.net, Rapyd's mobile Client Portal experience, enabling merchants to access key portal workflows from mobile.",
        "Contributed to Rapyd's shared UI component library powering merchant-facing web and mobile portals.",
        "Worked across Rapyd Client Portals, merchant dashboards, and internal tooling, building patterns later reused in Moment's Client Portal.",
        "Participated in hiring and technical screening for the Moment spin-up team during the Rapyd / MCG venture buildout.",
      ],
      technologies: ["React", "Node.js", "React Native", "TypeScript"],
      tagColor: "blue",
    },
    {
      company: "Astra Tech",
      location: "Dubai",
      title: "Lead Frontend Engineer",
      dates: "Sep 2021 - May 2022",
      terminalSummary: "Rizek marketplace rebuild, Next.js + Tailwind, conversion optimization",
      bullets: [
        "Led Rizek marketplace homepage and checkout rebuild with Next.js and Tailwind, improving booking, checkout, and responsive UX.",
        "Partnered with product, design, and backend teams to ship customer-facing marketplace improvements under tight timelines.",
      ],
      webBullets: [
        "Led the Rizek marketplace homepage and checkout rebuild using Next.js and Tailwind, improving the core booking and checkout experience.",
        "Rebuilt key marketplace flows with a focus on conversion, performance, responsive UX, and maintainable frontend architecture.",
        "Worked closely with product, design, and backend teams to ship customer-facing marketplace improvements under tight delivery timelines.",
      ],
      technologies: ["Next.js", "React", "Tailwind CSS"],
      tagColor: "green",
    },
    {
      company: "TPConnects Technologies",
      location: "UAE",
      title: "Lead Engineer",
      dates: "Jun 2019 - Sep 2021",
      terminalSummary:
        "Airline booking platforms, NDC integrations (40 airlines), full-stack delivery",
      bullets: [
        "Led airline booking platform delivery and shipped NDC integrations for Gulf Air, Oman Air, Singapore Airlines, and 7+ other airlines.",
        "Built NDC Marketplace features aggregating 40 airlines for Flight Centre Australia across search, booking, checkout, and integrations.",
      ],
      webBullets: [
        "Lead Engineer on airline booking platforms, shipping NDC integrations for Gulf Air, Oman Air, Singapore Airlines, and 7+ other airlines.",
        "Built and maintained NDC Marketplace features aggregating 40 airlines for Flight Centre Australia.",
        "Worked across booking, search, checkout, and integration flows for travel platforms handling complex airline supplier requirements.",
        "Led frontend and full-stack delivery across multiple airline and travel-commerce projects.",
      ],
      technologies: ["Node.js", "React", "Angular", "AWS", "Docker"],
      tagColor: "purple",
    },
  ],
  projects: [
    {
      name: "Cognifi",
      printableName: "Cognifi",
      description:
        "AI model aggregator across 10+ LLM providers with credit billing, model switching, and paying users.",
      webDescription:
        "Credit-based AI model aggregator across 10+ LLM providers with mid-conversation model switching. Live with paying users.",
      link: "github.com/umeranjum17/cognifi",
      url: "https://github.com/umeranjum17/cognifi",
      tags: ["Next.js", "TypeScript", "Stripe", "LLMs"],
    },
    {
      name: "Lumina Powerhouse",
      printableName: "Lumina Powerhouse",
      description: "Modular AI workstation with 10+ providers, RAG memory, and 900+ plugins.",
      webDescription:
        "Modular AI workstation with 10+ providers, RAG memory, and 900+ plugins. Built for power users who want a cockpit, not a chat box.",
      link: null,
      url: null,
      tags: ["Next.js", "RAG", "Vector Store"],
    },
    {
      name: "Flux",
      printableName: "Flux",
      description:
        "Multi-agent development orchestration system coordinating specialized Claude Code instances.",
      webDescription:
        "Multi-agent dev orchestration system that spawns specialized Claude Code instances and coordinates them on parallel development tasks.",
      link: null,
      url: null,
      tags: ["TypeScript", "Multi-Agent"],
    },
  ],
  skills: {
    Languages: ["TypeScript", "SQL", "Bash"],
    Backend: ["Node.js", "NestJS", "Hexagonal Architecture", "CQRS", "Outbox/CDC"],
    "Data/Streaming": [
      "PostgreSQL",
      "MongoDB",
      "TimescaleDB",
      "BigQuery",
      "Redpanda",
      "Kafka",
      "SNS/SQS",
      "Estuary Flow",
    ],
    Frontend: ["Next.js", "React", "React Native", "Tailwind", "shadcn", "Zustand", "Auth0"],
    "AI/Tooling": [
      "Claude Code",
      "Cursor",
      "OpenAI",
      "Gemini",
      "OpenRouter",
      "Docker",
      "GitHub Actions",
      "Linux/Arch",
    ],
  },
  education: {
    degree: "BSc Computer Science",
    school: "National University of Sciences and Technology (NUST), Islamabad",
    dates: "2013-2018",
    detail: "GPA 3.47/4.0",
  },
  beyond:
    "double-entry bookkeeping enjoyer - indie software products - arch + hyprland - weight training - dubai-to-pakistan real estate - daily-driver of my own tools",
  terminal: {
    handle: "umer",
    host: "dubai",
    timeZone: "Asia/Dubai",
    timeZoneLabel: "GST",
    os: "Arch Linux + Hyprland",
    editor: "neovim + Claude Code",
    events: "1.5M+ / day",
    beliefs: ["double-entry bookkeeping", "hexagonal architecture"],
    closingLine: "shipping things that work over things that impress.",
    neofetchBeyond: "double-entry bookkeeping enjoyer",
    files: ["about.txt", "projects/", "resume.pdf", "skills/", ".config/", ".env"],
    path: "~/portfolio",
    easterEggs: {
      sudo: "user is not in the sudoers file. this incident will be reported.",
      "sudo rm -rf /": "nice try. not today.",
      "rm -rf /": "permission denied. also, why?",
      "rm -rf /*": "not that kind of terminal.",
      ":q": "this isn't vim. but the muscle memory is respected.",
      ":wq": "saved. just kidding - there's nothing to save.",
      "cd ..": "you're already home.",
      hello: "hey! try clicking one of the buttons above, or type a command.",
      hi: "hi! try clicking one of the buttons above, or type a command.",
      "hire me": "bold move. check contact and let's talk.",
      "arch btw": "i use arch btw.",
      vim: "neovim, actually.",
      exit: "there is no escape from a good portfolio.",
      matrix: "wake up. the payments have you.",
      coffee: "brewing... done.",
      claude: "Claude Code is my daily driver.",
      opencode: "OpenCode? you're using it right now.",
    },
    skillBars: [
      { name: "TypeScript", level: 95, color: "orange" },
      { name: "Node.js/NestJS", level: 93, color: "green" },
      { name: "React/Next.js", level: 92, color: "blue" },
      { name: "PostgreSQL", level: 88, color: "purple" },
      { name: "Event Streaming", level: 85, color: "orange" },
      { name: "BigQuery", level: 82, color: "green" },
      { name: "MongoDB", level: 80, color: "yellow" },
      { name: "Docker", level: 78, color: "blue" },
      { name: "AI Tooling", level: 85, color: "purple" },
      { name: "Linux/Arch", level: 90, color: "blue" },
    ],
  },
} as const;

export const profiles = {
  en: englishProfile,
  // Add more locales by copying `englishProfile` and translating the text:
  // ar: arabicProfile,
  // fr: frenchProfile,
} as const;

export const defaultLocale = "en";
export type Locale = keyof typeof profiles;
export const supportedLocales = Object.keys(profiles) as Locale[];
export const profile = profiles[defaultLocale];

export const uiCopy = {
  en: {
    resume: {
      profile: "Profile",
      backToTerminal: "back to terminal",
      downloadPdf: "Download PDF",
      highlights: "Highlights",
      experience: "Experience",
      selectedProjects: "Selected Projects",
      technicalStack: "Technical Stack",
      skills: "Skills",
      education: "Education",
      beyondWork: "Beyond Work",
      builtWith: "Built with Next.js - Styled with Tailwind - View source on",
    },
    terminal: {
      bootLines: [
        "Initializing portfolio shell ...",
        "Loading profile content ...",
        "Indexing experience ...",
        "Preparing resume routes ...",
        "Ready.",
      ],
      commandsLabel: "commands:",
      utilsLabel: "utils:",
      tipsLabel: "tips:",
      tips: "tab autocomplete - ctrl+l clear - click any green command",
      skipToResume: "Skip to resume",
      skipHintDesktop: "esc or space to skip",
      skipHintMobile: "esc to skip",
      skip: "skip ->",
      inputPlaceholder: "explore - try highlights, stack, neofetch...",
      viewResume: "-> View Full Resume",
      downloadPdf: "v Download PDF",
      fastestContact: "fastest: email. slowest: linkedin DM.",
      typeResume: "type resume for the full story.",
      commandNotFound: "command not found",
      availableCommandsHint: "type help for available commands.",
      viewFullResume: "view full resume",
      downloadPdfLower: "download PDF",
      thinking: "thinking...",
      email: "email",
      web: "web",
      github: "github",
      linkedin: "linkedin",
      os: "OS",
      editor: "Editor",
      languages: "Lang",
      focus: "Focus",
      events: "Events",
      side: "Side",
      beyond: "Beyond",
    },
  },
} as const satisfies Record<Locale, unknown>;

export const copy = uiCopy[defaultLocale];

export function isSupportedLocale(locale: string): locale is Locale {
  return supportedLocales.includes(locale as Locale);
}

export function getProfile(locale: string = defaultLocale) {
  return isSupportedLocale(locale) ? profiles[locale] : profile;
}

export function getCopy(locale: string = defaultLocale) {
  return isSupportedLocale(locale) ? uiCopy[locale] : copy;
}

export type TagColor = "orange" | "blue" | "green" | "purple" | "yellow";
