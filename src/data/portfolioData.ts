export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: {
    name: string;
    level: string;
    experienceYears: number;
    highlight?: boolean;
  }[];
}

export interface TimelineItem {
  year: string;
  role: string;
  companyType: string;
  location: string;
  description: string;
  keyAchievements: string[];
  technologies: string[];
}

export interface TerminalCommand {
  command: string;
  description: string;
  output: {
    type: 'text' | 'code' | 'list' | 'architecture';
    content: string | string[];
  }[];
}

export const PORTFOLIO_DATA = {
  developer: {
    name: "Hemant Kunder",
    title: "Senior Software Engineer | AI-Augmented Full Stack Engineer",
    tagline: "Building Scalable Web Applications, Enterprise SaaS Platforms & Agentic AI Workflows",
    yearsExperience: 5,
    location: "Mangalore, Karnataka, India (Available for Global Remote & International Roles)",
    timezonesSupported: ["IST", "UTC", "EST", "PST", "CET"],
    availability: "Immediate / High Impact Collaboration",
    phone: "+91-932-142-7557",
    bio: "Senior Software Engineer with 5+ years of experience building scalable web applications, enterprise platforms and SaaS products using React, Next.js, TypeScript, NestJS and AWS. Experienced in full software lifecycle ownership spanning frontend architecture, backend systems, cloud infrastructure and CI/CD automation. Experienced in AI-assisted software development using Claude, Codex and agentic engineering workflows, integrating LLM APIs and designing scalable cloud-native systems. Passionate about SaaS architecture, developer productivity and AI-enabled applications.",
    socials: {
      github: "https://github.com/Hemantkunder2422",
      linkedin: "https://www.linkedin.com/in/hemantkunder",
      email: "mailto:hkunder0@gmail.com",
      calendar: "https://calendly.com",
    },
    stats: [
      { label: "Years of Experience", value: "5+" },
      { label: "Lighthouse Performance", value: "95+" },
      { label: "Monthly Users Served", value: "100k+" },
      { label: "Test Code Coverage", value: "95%" },
    ],
  },

  skillsCategories: [
    {
      title: "Frontend Architecture & Modern UI",
      description: "User-friendly, high-performance web apps with Core Web Vitals optimization, SSR, and micro-frontends.",
      iconName: "Layout",
      skills: [
        { name: "Next.js (SSR, SSG, CSR)", level: "Expert", experienceYears: 5, highlight: true },
        { name: "React.js & Micro Frontends", level: "Expert", experienceYears: 5, highlight: true },
        { name: "TypeScript & ES6+", level: "Expert", experienceYears: 5, highlight: true },
        { name: "TanStack Query & Router", level: "Expert", experienceYears: 4, highlight: true },
        { name: "Redux & State Management", level: "Expert", experienceYears: 5 },
        { name: "Tailwind CSS, SCSS & Styled Components", level: "Expert", experienceYears: 5 },
        { name: "Storybook & Design Systems", level: "Advanced", experienceYears: 4 },
        { name: "Interactive UI Modules & Gamification", level: "Expert", experienceYears: 5, highlight: true },
        { name: "Story-Driven UI Logic", level: "Advanced", experienceYears: 4 },
        { name: "WCAG Accessibility & Core Web Vitals", level: "Expert", experienceYears: 5 },
      ],
    },
    {
      title: "Backend, SaaS Architecture & APIs",
      description: "Multi-tenant SaaS architectures, RESTful & GraphQL APIs, RBAC, and distributed systems.",
      iconName: "Server",
      skills: [
        { name: "NestJS", level: "Expert", experienceYears: 4, highlight: true },
        { name: "Node.js", level: "Expert", experienceYears: 5, highlight: true },
        { name: "RESTful & GraphQL APIs", level: "Expert", experienceYears: 5, highlight: true },
        { name: "PostgreSQL & Prisma ORM", level: "Expert", experienceYears: 4, highlight: true },
        { name: "Redis & Socket.io", level: "Expert", experienceYears: 4 },
        { name: "Multi-Tenant SaaS & RBAC", level: "Expert", experienceYears: 4, highlight: true },
        { name: "Distributed Systems & Caching", level: "Advanced", experienceYears: 4 },
        { name: "Event-Driven Architecture", level: "Advanced", experienceYears: 4 },
      ],
    },
    {
      title: "Cloud Native, DevOps & Infrastructure",
      description: "Cloud infrastructure provisioning, CI/CD pipeline automation, and containerized deployments.",
      iconName: "Cloud",
      skills: [
        { name: "AWS (EC2, S3, SES, IAM)", level: "Expert", experienceYears: 5, highlight: true },
        { name: "GitHub Actions & CI/CD Pipelines", level: "Expert", experienceYears: 5, highlight: true },
        { name: "Docker & Containerization", level: "Expert", experienceYears: 4, highlight: true },
        { name: "PM2 Process Manager", level: "Expert", experienceYears: 5 },
        { name: "Linux & Nginx", level: "Advanced", experienceYears: 4 },
        { name: "Webpack & Babel", level: "Advanced", experienceYears: 5 },
      ],
    },
    {
      title: "AI Engineering & Agentic Workflows",
      description: "LLM integrations, prompt engineering, agentic workflows, and developer productivity automation.",
      iconName: "Cpu",
      skills: [
        { name: "Claude & OpenAI Codex", level: "Expert", experienceYears: 3, highlight: true },
        { name: "OpenAI APIs & LLM Integrations", level: "Expert", experienceYears: 3, highlight: true },
        { name: "Agentic Software Development", level: "Expert", experienceYears: 3, highlight: true },
        { name: "AI-Assisted Software Engineering", level: "Expert", experienceYears: 4, highlight: true },
        { name: "Prompt Engineering", level: "Expert", experienceYears: 3 },
        { name: "Developer Productivity Automation", level: "Expert", experienceYears: 4 },
      ],
    },
    {
      title: "Testing, Quality & Engineering Tools",
      description: "End-to-end automated testing, high code coverage, and engineering collaboration best practices.",
      iconName: "Database",
      skills: [
        { name: "Jest & React Testing Library", level: "Expert", experienceYears: 5, highlight: true },
        { name: "Cypress E2E Testing", level: "Advanced", experienceYears: 4, highlight: true },
        { name: "Git & GitHub Version Control", level: "Expert", experienceYears: 5 },
        { name: "Lighthouse Performance Tuning", level: "Expert", experienceYears: 5 },
        { name: "VS Code & Figma Collaboration", level: "Expert", experienceYears: 5 },
      ],
    },
  ] as SkillCategory[],

  timeline: [
    {
      year: "Mar 2025 – Present",
      role: "Software Engineer",
      companyType: "Bix Bytes Solutions AG",
      location: "Mangalore, Karnataka, India",
      description: "Architecting and maintaining micro front-end modules for enterprise-grade applications while driving Core Web Vitals optimization and AI-assisted engineering workflows.",
      keyAchievements: [
        "Created user-friendly, high-performance UIs using Next.js with SEO best practices and Core Web Vitals optimization.",
        "Architected and maintained micro front-end modules for enterprise-grade applications ensuring modularity and scalability.",
        "Integrated RESTful and GraphQL APIs with Redux and TanStack Query.",
        "Optimized performance using SSR, code splitting, lazy loading and image optimization.",
        "Collaborated with UX teams to deliver accessible WCAG compliant interfaces and contributed to Storybook design systems.",
        "Led code reviews and mentored junior developers on architecture and engineering best practices.",
        "Spearheaded Lighthouse audits achieving 95+ performance scores and leveraged Claude & Codex workflows to accelerate development.",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Redux", "TanStack Query", "GraphQL", "Storybook", "Claude / Codex", "SSR / Micro Frontends"],
    },
    {
      year: "Aug 2021 – Feb 2025 (3.5+ Years)",
      role: "Software Developer I",
      companyType: "Nablasol Digital Services",
      location: "New Delhi, India",
      description: "Led development of React and Next.js applications serving 100k+ monthly users, implementing scalable backend integrations and automated test suites.",
      keyAchievements: [
        "Led development of React applications serving 100k+ monthly users improving performance by 40%.",
        "Enhanced page load speed by 40% using Next.js SSR, image optimization and lazy loading.",
        "Improved accessibility scores by 15% ensuring WCAG 2.1 compliance.",
        "Designed reusable TypeScript component libraries reducing implementation time by 30%.",
        "Led testing initiatives increasing code coverage to 95% and reducing production issues by 35%.",
        "Mentored junior developers improving team collaboration and engineering quality.",
        "Integrated OCR APIs, ElasticSearch, Google Analytics, Dialogflow and CRM APIs for enterprise-grade applications.",
      ],
      technologies: ["React.js", "Next.js", "TypeScript", "ElasticSearch", "OCR APIs", "Dialogflow", "Jest", "WCAG 2.1", "CRM APIs"],
    },
    {
      year: "2020 – 2021",
      role: "Software Engineer Intern",
      companyType: "WhiteHat Jr",
      location: "India / Remote",
      description: "Developed interactive web development modules, story-driven UI components, and gamified learning experiences using JavaScript and modern frontend technologies.",
      keyAchievements: [
        "Built interactive UI modules and gamified learning experiences for web development curricula.",
        "Implemented story-driven interactive components and visual logic using JavaScript and web standards.",
        "Collaborated with curriculum designers and product teams to enhance user engagement and interactive learning workflows.",
      ],
      technologies: ["JavaScript", "Web Dev", "Interactive UI", "Gamification", "Story-driven UI", "HTML5", "CSS3"],
    },
  ] as TimelineItem[],

  terminalCommands: [
    {
      command: "help",
      description: "List all available interactive terminal commands",
      output: [
        { type: "text", content: "⚡ Welcome to Hemant Kunder's Interactive Engineering Terminal (v2.6.0-AI)" },
        { type: "text", content: "Type or click any command below to test my technical skills live:" },
        {
          type: "list",
          content: [
            "skills       - Display core competencies & 5+ YOE technical stack",
            "experience   - View experience at Bix Bytes Solutions AG, Nablasol & WhiteHat Jr",
            "architecture - Show a live ASCII diagram of my SaaS & Next.js/NestJS architecture",
            "ai-llm       - View how I integrate Claude, Codex & Agentic Workflows in production",
            "why-hire     - Discover why hiring me for Indian or International roles is a win",
            "contact      - Get direct email, phone, LinkedIn, and GitHub coordinates",
            "clear        - Clear the terminal console",
          ],
        },
      ],
    },
    {
      command: "skills",
      description: "Display core competencies & 5+ YOE technical stack",
      output: [
        { type: "text", content: "🎯 Core Competency Assessment — Senior Software Engineer | AI-Augmented Full Stack:" },
        {
          type: "list",
          content: [
            "Languages & Frontend: JavaScript (ES6+), TypeScript, React.js, Next.js, Redux, Tailwind CSS, TanStack Query/Router, Storybook, Micro Frontends, SSR/SSG/CSR",
            "Backend & Database: Node.js, NestJS, REST APIs, GraphQL APIs, PostgreSQL, Prisma ORM, Redis, Socket.io",
            "SaaS Architecture: System Design, API Design, Multi-Tenant SaaS Architecture, RBAC, Distributed Systems, Caching Strategies, Event-Driven Architecture",
            "Cloud & DevOps: AWS (EC2, S3, SES, IAM), GitHub Actions, CI/CD Pipelines, Docker, PM2, Linux, Nginx",
            "AI Engineering: Claude, OpenAI Codex, OpenAI APIs, LLM API Integrations, Agentic Software Dev, Prompt Engineering, AI Workflow Automation",
            "Testing & Quality: Jest, Cypress, React Testing Library, 95% Test Coverage, 95+ Lighthouse Scores",
          ],
        },
      ],
    },
    {
      command: "experience",
      description: "View professional experience at Bix Bytes Solutions AG, Nablasol & WhiteHat Jr",
      output: [
        {
          type: "text",
          content: "📈 Professional Experience Breakdown:",
        },
        {
          type: "list",
          content: [
            "Mar 2025 - Present: Senior Software Engineer @ Bix Bytes Solutions AG (Mangalore) — Micro front-ends, Core Web Vitals optimization, Lighthouse 95+ scores, Claude & Codex agentic workflows.",
            "Aug 2021 - Feb 2025: Software Developer I @ Nablasol Digital Services (New Delhi) — Led React/Next.js apps serving 100k+ monthly users, 40% performance gain, 95% test coverage, OCR/ElasticSearch integration.",
            "2020 - 2021: Software Engineer Intern @ WhiteHat Jr — Built interactive web dev modules, gamified learning experiences, and story-driven UI in JavaScript.",
          ],
        },
      ],
    },
    {
      command: "architecture",
      description: "Show my scalable SaaS & System Design blueprint",
      output: [
        {
          type: "text",
          content: "🌐 Multi-Tenant SaaS & High-Performance Architecture Blueprint:",
        },
        {
          type: "code",
          content: `[Client Request / Micro-Frontend Modules]
        │
        ▼
┌──────────────────────────────────────────────┐
│  Next.js (SSR / SSG / TanStack Query / CSS)  │
└──────────────────────────────────────────────┘
        │
        ▼  REST / GraphQL APIs (RBAC + Rate-Limit)
┌──────────────────────────────────────────────┐
│  NestJS / Node.js Backend & Socket.io        │
└──────────────────────────────────────────────┘
        │
     ┌──┴─────────────────────────┐
     ▼                            ▼
┌──────────────┐          ┌───────────────────────┐
│ Redis Cache  │          │ AWS EC2, S3, SES, RDS │
│ & Pub/Sub    │          │ (PostgreSQL + Prisma) │
└──────────────┘          └───────────────────────┘
     │                            │
     ▼                            ▼
┌──────────────────────────────────────────────┐
│  AI-Augmented Engine (Claude / OpenAI Codex) │
└──────────────────────────────────────────────┘`,
        },
      ],
    },
    {
      command: "ai-llm",
      description: "View production AI & LLM integration experience",
      output: [
        {
          type: "text",
          content: "🤖 AI Engineering & Agentic Workflow Excellence:",
        },
        {
          type: "list",
          content: [
            "1. Agentic Software Development: Leverage Claude and OpenAI Codex powered engineering workflows to dramatically accelerate development cycles.",
            "2. LLM API Integrations: Integrated OpenAI APIs and custom prompt engineering pipelines for automated data classification and developer productivity.",
            "3. AI Workflow Automation: Built automated code generation, documentation, and test-suite writing assistants.",
            "4. Cloud Native AI: Architected scalable backend services on AWS to support asynchronous AI processing and high-concurrency LLM requests.",
          ],
        },
      ],
    },
    {
      command: "why-hire",
      description: "Why hire for Indian or International roles?",
      output: [
        {
          type: "text",
          content: "🌍 Full Software Lifecycle Ownership & International Quality Standards:",
        },
        {
          type: "list",
          content: [
            "✅ 5+ Years Production Impact: Served 100k+ monthly active users with 40% performance improvement and 95+ Lighthouse scores.",
            "✅ Full-Stack & SaaS Ownership: Expertise spanning Next.js micro-frontends, NestJS/PostgreSQL backends, RBAC multi-tenant architectures, and AWS CI/CD pipelines.",
            "✅ AI-Augmented Velocity: Proficient in Claude, Codex, and agentic engineering workflows to deliver enterprise code 2x-3x faster.",
            "✅ Proven Leadership: Mentored junior developers, led code reviews, and contributed to Storybook design systems.",
          ],
        },
      ],
    },
    {
      command: "contact",
      description: "Get direct contact coordinates",
      output: [
        {
          type: "text",
          content: "📬 Let's Build World-Class Software Together:",
        },
        {
          type: "list",
          content: [
            "Email    : hkunder0@gmail.com",
            "Phone    : +91-932-142-7557",
            "Location : Mangalore, Karnataka, India • Global Remote Friendly",
            "LinkedIn : https://www.linkedin.com/in/hemantkunder",
            "GitHub   : https://github.com/Hemantkunder2422",
          ],
        },
      ],
    },
  ] as TerminalCommand[],
};
