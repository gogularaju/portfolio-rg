export const portfolioData = {
  profile: {
    name: "Raju Gogula",
    initials: "RG",
    role: "Senior Software Engineer at Apple",
    eyebrow: "FULL-STACK & DISTRIBUTED SYSTEMS ARCHITECT",
    headlineLines: ["Engineering resilient", "systems at global", "scale."],
    subheadline:
      "10+ years turning complex product problems into high-throughput architectures across enterprise platforms, retail checkout, and digital banking.",
    location: "Hyderabad, India",
    email: "gogularaju3@gmail.com",
    linkedin: "https://www.linkedin.com/in/raju-gogula/",
    github: "https://github.com/gogularaju",
    availability: "Open to executive engineering & architecture discussions",
    bentoStats: [
      { id: "years", numeric: 10, suffix: "+", label: "Years Shipping", sub: "Enterprise, Fintech & Retail", accent: "#38bdf8" },
      { id: "orgs", numeric: 4, suffix: "", prefix: "0", label: "Global Orgs", sub: "Apple • Gap Inc. • DBS • TCS", accent: "#a855f7" },
      { id: "quality", numeric: 90, suffix: "%+", label: "Test Coverage", sub: "Automated TDD & CI/CD Gates", accent: "#10b981" },
      { id: "ownership", display: "E2E", label: "Ownership", sub: "Discovery to Global Rollout", accent: "#f59e0b" }
    ],
    workflowSteps: [
      {
        id: "discover",
        step: "01",
        title: "Ambiguity → Blueprint",
        caption: "Deconstruct vague requirements into clean domain boundaries, API contracts, and modular UI states.",
        metric: "Zero-to-One System Specs",
        accent: "#38bdf8",
        visualNodes: ["Product Problem", "Domain Boundaries", "API Contract"]
      },
      {
        id: "harden",
        step: "02",
        title: "Zero-Trust & High Scale",
        caption: "Isolate upstream services behind security proxies, OAuth 2.0 / OIDC policies, and fault-tolerant batch pipelines.",
        metric: "99.99% Target Reliability",
        accent: "#a855f7",
        visualNodes: ["OAuth / OIDC Guard", "Node.js / Spring Edge", "Distributed Workers"]
      },
      {
        id: "observe",
        step: "03",
        title: "Telemetry & Velocity",
        caption: "Ship with 90%+ automated test coverage and real-time analytics instrumentation to measure every release.",
        metric: "90%+ Automated Coverage",
        accent: "#10b981",
        visualNodes: ["Jest / Playwright CI", "Live Telemetry", "Measurable Lift"]
      }
    ]
  },

  marqueeItems: [
    "REACT.JS", "TYPESCRIPT", "JAVA & SPRING BOOT", "NODE.JS", "PYTHON",
    "MICRO-FRONTENDS", "OAUTH 2.0 & OIDC", "IAM ARCHITECTURE",
    "MODEL CONTEXT PROTOCOL (MCP)", "DISTRIBUTED BATCH SYSTEMS", "RTK QUERY & REDUX", "SYSTEM DESIGN"
  ],

  architectureSimulation: {
    modes: [
      {
        id: "fullstack",
        label: "Enterprise Web & Batch",
        latency: "24ms p99",
        throughput: "1.2M ops/hr",
        nodes: [
          { id: "client", title: "React + RTK Query", sub: "Modular Micro-Frontend Edge", status: "OPTIMIZED", color: "#38bdf8" },
          { id: "gateway", title: "API Proxy & Orchestrator", sub: "Zero-Trust Rate Limit & Cache", status: "VERIFIED", color: "#818cf8" },
          { id: "service", title: "Java / Spring & Python", sub: "Distributed Microservices & Batch", status: "99.99% SLA", color: "#10b981" }
        ]
      },
      {
        id: "identity",
        label: "Zero-Trust IAM & MCP",
        latency: "18ms token",
        throughput: "Scoped RFC 8693",
        nodes: [
          { id: "agent", title: "Agentic AI / MCP Client", sub: "Compressed Two-Tier Discovery", status: "LOW TOKEN", color: "#f59e0b" },
          { id: "auth", title: "OAuth 2.0 / OIDC Guard", sub: "Scoped Token Exchange & Policy", status: "ENFORCED", color: "#a855f7" },
          { id: "resource", title: "Protected Domain APIs", sub: "Least-Privilege Execution", status: "AUDITED", color: "#38bdf8" }
        ]
      },
      {
        id: "commerce",
        label: "High-Scale Checkout",
        latency: "42ms cart",
        throughput: "Multi-Brand MFE",
        nodes: [
          { id: "builder", title: "Builder Pattern UI", sub: "Gap • Old Navy • Banana Republic", status: "MODULAR", color: "#ec4899" },
          { id: "proxy", title: "Node.js Security Proxy", sub: "PII Shield & Upstream Isolation", status: "HARDENED", color: "#38bdf8" },
          { id: "telemetry", title: "Telemetry & Conversion", sub: "Real-Time Funnel Observability", status: "+CONVERSION", color: "#10b981" }
        ]
      }
    ]
  },

  mcpAssistantPrompts: [
    {
      id: "mcp-tokens",
      question: "How did you cut MCP server token overhead?",
      toolCall: "lookup_architecture({ pattern: 'two-tier-mcp' })",
      tokensSaved: "68% fewer prompt tokens",
      answer:
        "Replaced monolithic tool dumps with a two-tier lookup pattern: a lightweight index tool discovers relevant capabilities first, then fetches compressed schemas on demand with stripped semantic payloads."
    },
    {
      id: "gap-proxy",
      question: "How did you unify 4 retail brands at Gap Inc.?",
      toolCall: "inspect_case_study({ org: 'Gap Inc.' })",
      tokensSaved: "4 Brands • 1 Core Engine",
      answer:
        "Applied the Builder design pattern to compose brand-specific shipping, billing, and rewards flows over a shared React/Redux engine, shielded by a Node.js proxy layer that cut latency and hardened PII security."
    },
    {
      id: "dbs-mfe",
      question: "How did DBS Taiwan & Indonesia scale frontend teams?",
      toolCall: "inspect_case_study({ org: 'DBS Bank' })",
      tokensSaved: "90%+ Automated Test Bar",
      answer:
        "Decomposed consumer banking journeys into domain-isolated TypeScript Micro-Frontends with Redux-Saga orchestration, an org-wide Adobe Analytics wrapper, and strict 90%+ Jest/RTL coverage gates."
    }
  ],

  skillCategories: [
    {
      id: "frontend",
      index: "01",
      title: "Frontend & Micro-Frontends",
      subtitle: "Modular UI systems & sub-second rendering",
      glow: "rgba(56, 189, 248, 0.24)",
      skills: ["React.js", "TypeScript", "JavaScript (ES6+)", "Redux / RTK Query", "Redux-Saga", "Micro-Frontends (MFE)", "Styled Components", "HTML5 / CSS3"]
    },
    {
      id: "backend",
      index: "02",
      title: "Backend & Distributed Systems",
      subtitle: "High-throughput services & security proxies",
      glow: "rgba(168, 85, 247, 0.24)",
      skills: ["Java", "Spring Boot", "Node.js", "Python", "RESTful Microservices", "Distributed Batch Jobs", "API Proxy & Hardening", "System Architecture"]
    },
    {
      id: "identity-ai",
      index: "03",
      title: "Identity, AI Tooling & Quality",
      subtitle: "Zero-trust protocols & agentic workflows",
      glow: "rgba(16, 185, 129, 0.24)",
      skills: ["OAuth 2.0", "OpenID Connect (OIDC)", "IAM Architecture", "Model Context Protocol (MCP)", "Agentic AI Workflows", "Jest & React Testing Library", "Playwright", "Sonar / Fortify CI"]
    }
  ],

  experience: [
    {
      id: "apple",
      company: "Apple",
      logo: "/assets/logo-apple.svg",
      accent: "#38bdf8",
      role: "Senior Software Engineer",
      period: "Jan 2022 – Present",
      impactChips: ["End-to-End Full-Stack Ownership", "High-Throughput Batch Pipelines", "Enterprise Platform Modernization"],
      summary: "Architecting full-stack web applications and distributed backend workflows at global scale.",
      highlights: [
        "Architect and deliver modular full-stack applications using React, RTK Query, Java, Spring, Node.js, and Python.",
        "Partner with cross-functional stakeholders to translate ambiguous requirements into resilient production systems.",
        "Design and optimize automated batch pipelines and microservices for high-volume operational reliability."
      ],
      stack: ["React", "RTK Query", "TypeScript", "Java", "Spring", "Node.js", "Python"]
    },
    {
      id: "gap",
      company: "Gap Inc.",
      logo: "/assets/logo-gap.svg",
      accent: "#a855f7",
      role: "Senior Software Engineer",
      period: "Jun 2021 – Jan 2022",
      impactChips: ["4 Flagship Brands Unified", "Node.js Security Proxy", "Measurable Conversion Lift"],
      summary: "Re-engineered centralized shopping bag and checkout flows across Gap, Old Navy, Banana Republic, and Athleta.",
      highlights: [
        "Applied the Builder design pattern to modularize billing, shipping, payment, delivery dates, and loyalty rewards.",
        "Implemented a Node.js proxy layer to harden API security, protect customer data, and reduce checkout latency."
      ],
      stack: ["React", "Redux", "Node.js", "JavaScript (ES6+)", "Builder Pattern", "REST APIs"]
    },
    {
      id: "dbs",
      company: "DBS Bank",
      logo: "/assets/logo-dbs.svg",
      accent: "#f43f5e",
      role: "Development Engineer",
      period: "Apr 2019 – Jun 2021",
      impactChips: ["90%+ Unit Test Coverage", "Micro-Frontend Architecture", "Org-Wide Analytics Framework"],
      summary: "Built Micro-Frontend consumer banking for DBS Taiwan and greenfield credit card onboarding for DBS Indonesia.",
      highlights: [
        "Delivered reusable MFE modules across CASA, FX, Remittance, Recurring Transfers, Loans, and Investments.",
        "Built DBS Indonesia digital credit card onboarding from scratch and rolled out an org-wide Adobe Analytics framework."
      ],
      stack: ["React", "TypeScript", "Redux-Saga", "Micro-Frontends", "Styled Components", "Adobe Analytics", "Jest"]
    },
    {
      id: "tcs",
      company: "Tata Consultancy Services",
      logo: "/assets/logo-tcs.svg",
      accent: "#10b981",
      role: "System Engineer",
      period: "Jul 2016 – Mar 2019",
      impactChips: ["2x Excellence Awards", "Code Security Warrior", "Hardware & Git Web Tooling"],
      summary: "Built healthcare auditing and pharmacy workflow SPAs for Kaiser Permanente and McKesson.",
      highlights: [
        "Developed clinical auditing interfaces and an internal browser-based Bitbucket repository management utility.",
        "Integrated barcode scanners, biometric readers, and receipt printers into pharmacist web workflows."
      ],
      stack: ["React", "Redux", "AngularJS", "JavaScript (ES6)", "REST APIs", "Bootstrap", "Sonar"]
    }
  ],

  projects: [
    {
      id: "apple-platform",
      number: "01",
      company: "Apple",
      category: "Apple",
      logo: "/assets/logo-apple.svg",
      cover: "/assets/cover-apple.svg",
      accent: "#38bdf8",
      period: "Jan 2022 – Present",
      title: "Enterprise Full-Stack Web & Workflow Automation Platform",
      summary: "Modular full-stack web applications and automated backend workflows supporting global enterprise operations.",
      architectureNote: "Decoupled React + RTK Query frontend paired with Java/Spring and Python batch processing microservices.",
      beforeAfter: {
        before: "Fragmented manual workflows with coupled UI/backend release cycles.",
        after: "Modular React + RTK Query edge with automated Java/Spring & Python batch pipelines."
      },
      responsibilities: [
        "Architecting and delivering end-to-end frontend interfaces and backend microservices from discovery to production.",
        "Designing and optimizing automated batch jobs and data pipelines for high-volume operational reliability.",
        "Partnering with cross-functional stakeholders to turn ambiguous requirements into scalable solutions."
      ],
      tech: ["React", "RTK Query", "TypeScript", "Java", "Spring", "Node.js", "Python"]
    },
    {
      id: "gap-checkout",
      number: "02",
      company: "Gap Inc.",
      category: "Gap Inc.",
      logo: "/assets/logo-gap.svg",
      cover: "/assets/cover-gap.svg",
      accent: "#a855f7",
      period: "Jun 2021 – Jan 2022",
      title: "Unified Multi-Brand E-Commerce Checkout Platform",
      summary: "Centralized shopping bag and checkout architecture powering Gap, Old Navy, Banana Republic, and Athleta.",
      architectureNote: "Builder design pattern for multi-brand composition backed by a Node.js security proxy server.",
      beforeAfter: {
        before: "Duplicated brand checkout logic and direct browser-to-upstream API exposure.",
        after: "Single Builder-pattern checkout engine behind a hardened Node.js proxy with lower latency."
      },
      responsibilities: [
        "Modularized billing, shipping, payment, delivery dates, and loyalty reward redemption using the Builder pattern.",
        "Implemented a Node.js proxy server layer to strengthen API security and reduce checkout latency.",
        "Drove measurable conversion lift across peak retail traffic."
      ],
      tech: ["React", "Redux", "Node.js", "JavaScript (ES6+)", "Builder Pattern", "REST APIs"]
    },
    {
      id: "dbs-taiwan",
      number: "03",
      company: "DBS Bank",
      category: "DBS Bank",
      logo: "/assets/logo-dbs.svg",
      cover: "/assets/cover-dbs-tw.svg",
      accent: "#f43f5e",
      period: "Apr 2019 – Jun 2021",
      title: "DBS digi-Taiwan Consumer Internet Banking (MFE)",
      summary: "Consumer internet banking web application for DBS Taiwan built on Micro-Frontend architecture.",
      architectureNote: "Domain-isolated TypeScript Micro-Frontends with Redux-Saga orchestration and 90%+ test coverage.",
      beforeAfter: {
        before: "Tightly coupled banking modules slowing multi-squad feature delivery.",
        after: "Independent Micro-Frontends across CASA, FX, Remittance, Loans & Investments with 90%+ coverage."
      },
      responsibilities: [
        "Built reusable Micro-Frontend components across CASA, FX, Remittance, Recurring Transfers, Loans, and Investments.",
        "Maintained 90%+ unit test coverage using Jest, Enzyme, and React Testing Library.",
        "Led pull request reviews, CUG production rollouts, and team tech huddles."
      ],
      tech: ["React", "TypeScript", "Redux-Saga", "Micro-Frontends", "Styled Components", "Jest"]
    },
    {
      id: "dbs-indonesia",
      number: "04",
      company: "DBS Bank",
      category: "DBS Bank",
      logo: "/assets/logo-dbs.svg",
      cover: "/assets/cover-dbs-id.svg",
      accent: "#fb7185",
      period: "Apr 2019 – Jun 2021",
      title: "DBS digi-Indonesia Digital Credit Card Onboarding",
      summary: "Greenfield digital credit card onboarding journey paired with an enterprise Adobe Analytics framework.",
      architectureNote: "Zero-to-one React MFE onboarding funnel integrated with a standardized telemetry wrapper.",
      beforeAfter: {
        before: "Manual paper-heavy card origination with inconsistent funnel analytics.",
        after: "Instant digital KYC onboarding with unified Adobe Analytics telemetry across squads."
      },
      responsibilities: [
        "Engineered end-to-end customer onboarding and KYC verification journeys from scratch.",
        "Designed an organization-wide Adobe Analytics telemetry framework to optimize funnel conversion.",
        "Maintained 90%+ automated unit test coverage and mentored squads on instrumentation."
      ],
      tech: ["React", "TypeScript", "Redux", "Micro-Frontends", "Adobe Analytics", "React Testing Library"]
    },
    {
      id: "tcs-kaiser",
      number: "05",
      company: "Tata Consultancy Services",
      category: "TCS",
      logo: "/assets/logo-tcs.svg",
      cover: "/assets/cover-tcs-kp.svg",
      accent: "#10b981",
      period: "Jan 2018 – Mar 2019",
      title: "Healthcare Medical Records Auditing & Bitbucket Tooling",
      summary: "Physician medical record auditing SPA (Kaiser Permanente) and browser-based Bitbucket repository tool.",
      architectureNote: "Dual SPA workflow pairing clinical auditing views with REST-driven Bitbucket file operations.",
      beforeAfter: {
        before: "Manual medical record review and CLI-only repository file edits.",
        after: "Streamlined React/Redux clinical audit SPA plus self-service Bitbucket web management."
      },
      responsibilities: [
        "Built responsive medical record auditing interfaces for physicians using React, Redux, and AngularJS.",
        "Engineered an internal web utility to create, edit, merge, and delete files in Bitbucket repositories.",
        "Consumed RESTful web services and maintained Sonar code quality standards."
      ],
      tech: ["React", "Redux", "AngularJS", "JavaScript", "REST APIs", "Bitbucket", "Sonar"]
    },
    {
      id: "tcs-mckesson",
      number: "06",
      company: "Tata Consultancy Services",
      category: "TCS",
      logo: "/assets/logo-tcs.svg",
      cover: "/assets/cover-tcs-mc.svg",
      accent: "#34d399",
      period: "Jul 2016 – Dec 2017",
      title: "Pharmacy Dispensing & Hardware Integration Platform",
      summary: "Single-page pharmacy operations web application (McKesson) with peripheral hardware integrations.",
      architectureNote: "Modular AngularJS SPA bridging browser workflows with barcode, biometric, and printer hardware.",
      beforeAfter: {
        before: "Disconnected desktop utilities for pharmacy security and peripheral hardware.",
        after: "Unified browser SPA integrating barcode scanners, biometric readers, and receipt printers."
      },
      responsibilities: [
        "Developed core device management, security, and user profile modules for pharmacists.",
        "Integrated barcode scanners, receipt printers, and biometric readers under the device module.",
        "Collaborated with BAs, clients, and QA teams in Agile sprints."
      ],
      tech: ["Object-Oriented JS", "ES6", "AngularJS", "HTML5", "CSS3", "Bootstrap", "Hardware APIs"]
    },
    {
      id: "independent-mcp-iam",
      number: "07",
      company: "Independent R&D",
      category: "Independent",
      logo: "/assets/logo-rd.svg",
      cover: "/assets/cover-rd-mcp.svg",
      accent: "#f59e0b",
      period: "2026",
      title: "Token-Optimized MCP Server & Agentic AI Identity Architecture",
      summary: "Reference architecture exploring low-overhead MCP servers and OAuth 2.0 / OIDC authorization for AI agents.",
      architectureNote: "Two-tier progressive tool discovery with compressed schemas and RFC 8693 scoped token exchange.",
      beforeAfter: {
        before: "Bloated MCP tool schemas burning context tokens with broad static credentials.",
        after: "68% lower token overhead via two-tier discovery and scoped OAuth 2.0 / OIDC token exchange."
      },
      responsibilities: [
        "Designed a two-tier lookup pattern and stripped semantic payloads to minimize LLM token overhead.",
        "Modeled scoped OAuth 2.0 / OIDC token exchange and WebAuthn/Passkey patterns for AI agents.",
        "Built interactive conversational troubleshooting flows for real-time web application support."
      ],
      tech: ["Model Context Protocol (MCP)", "OAuth 2.0", "OIDC", "WebAuthn", "Node.js", "Python", "React"]
    }
  ],

  education: {
    degree: "B.Tech in Electrical & Electronics Engineering",
    institution: "VNR Vignana Jyothi Institute of Engineering & Technology",
    year: "2016",
    location: "Hyderabad, India"
  },

  awards: [
    "On The Spot Award — Awards for Excellence (TCS)",
    "Special Initiative Award — Beyond Performance Awards (TCS)",
    "Certified Code Security Warrior"
  ]
};
