export const portfolioData = {
  profile: {
    name: "Raju Gogula",
    initials: "RG",
    role: "Senior Software Engineer at Apple",
    eyebrow: "SYSTEMS ARCHITECTURE // FULL-STACK & DISTRIBUTED SYSTEMS",
    headlineLines: ["Engineering resilient", "systems at global", "scale."],
    subheadline:
      "10+ years turning ambiguous product and technical challenges into clean, high-reliability architectures across enterprise platforms, global e-commerce, and digital banking.",
    location: "Hyderabad, India",
    email: "gogularaju3@gmail.com",
    linkedin: "https://www.linkedin.com/in/raju-gogula/",
    github: "https://github.com/rajugogula",
    availability: "Open to executive engineering & architectural discussions",
    about: [
      "I build scalable, resilient full-stack applications and distributed systems engineered for reliability and performance at global scale.",
      "Currently a Senior Software Engineer at Apple, I drive end-to-end engineering solutions—taking ambiguous business and technical challenges from problem discovery and architecture through implementation and production.",
      "Over 10+ years across Apple, Gap Inc., and DBS Bank, my work has spanned enterprise web platforms, high-traffic e-commerce checkouts, multi-market digital banking systems, and identity & access architecture. Whether re-engineering consumer retail flows, building micro-frontend banking journeys, or scaling distributed backend services and automated workflows, my focus remains on clean system design and measurable reliability."
    ],
    bentoStats: [
      { id: "years", numeric: 10, suffix: "+", label: "Years in Production", sub: "Enterprise, Fintech & Retail", accent: "#38bdf8" },
      { id: "orgs", numeric: 4, suffix: "", prefix: "0", label: "Global Engineering Orgs", sub: "Apple • Gap Inc. • DBS • TCS", accent: "#a855f7" },
      { id: "quality", numeric: 90, suffix: "%+", label: "Test Coverage Bar", sub: "TDD / BDD & CI/CD Quality", accent: "#10b981" },
      { id: "ownership", display: "E2E", label: "System Ownership", sub: "Discovery to Global Rollout", accent: "#f59e0b" }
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

  skillCategories: [
    {
      id: "frontend",
      index: "01",
      title: "Frontend & Micro-Frontends",
      subtitle: "Modular UI systems, state orchestration & sub-second rendering",
      glow: "rgba(56, 189, 248, 0.24)",
      skills: ["React.js", "TypeScript", "JavaScript (ES6+)", "Redux / RTK Query", "Redux-Saga", "Micro-Frontends (MFE)", "Styled Components", "HTML5 / CSS3"]
    },
    {
      id: "backend",
      index: "02",
      title: "Backend & Distributed Systems",
      subtitle: "High-throughput microservices, security proxies & batch pipelines",
      glow: "rgba(168, 85, 247, 0.24)",
      skills: ["Java", "Spring Boot", "Node.js", "Python", "RESTful Microservices", "Distributed Batch Jobs", "API Proxy & Hardening", "System Architecture"]
    },
    {
      id: "identity-ai",
      index: "03",
      title: "Identity, AI Tooling & Quality",
      subtitle: "Zero-trust protocols, agentic workflows & automated verification",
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
      summary: "Driving end-to-end architecture and production delivery for full-stack web applications and distributed backend workflows.",
      highlights: [
        "Architect and deliver modular full-stack enterprise applications using React, RTK Query, Java, Spring, Node.js, and Python at global scale.",
        "Partner directly with cross-functional stakeholders to clarify ambiguous operational requirements and ship resilient engineering solutions.",
        "Design and optimize high-throughput backend microservices and automated batch pipelines for data reliability and system performance.",
        "Drive frontend modernization, clean API contracts, and engineering quality standards across enterprise platforms."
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
      summary: "Re-engineered centralized shopping bag and checkout architecture powering Gap, Old Navy, Banana Republic, and Athleta.",
      highlights: [
        "Streamlined multi-brand checkout journeys across billing, shipping, payment, delivery dates, and loyalty reward redemption using React, Redux, and Node.js.",
        "Applied the Builder design pattern to keep multi-brand checkout features modular, extensible, and maintainable.",
        "Implemented a dedicated Node.js proxy server layer to strengthen API security, protect customer data, and reduce checkout latency—driving measurable conversion lift."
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
      summary: "Built Micro-Frontend consumer banking platforms for DBS Taiwan and greenfield digital credit card onboarding for DBS Indonesia.",
      highlights: [
        "Delivered reusable Micro-Frontend modules for DBS digi-Taiwan across Account Summary (CASA), Foreign Exchange (FX), Remittance, Recurring Transfers, Loan Payments, and Investments.",
        "Built the greenfield digital credit card onboarding platform for DBS digi-Indonesia from scratch while maintaining 90%+ automated unit test coverage.",
        "Architected an organization-wide Adobe Analytics telemetry framework and led pull request reviews, CUG production rollouts, and global technical interviews."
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
      summary: "Developed healthcare auditing and pharmacy workflow single-page applications for US healthcare leaders Kaiser Permanente and McKesson.",
      highlights: [
        "Built responsive medical record auditing interfaces for physicians (Kaiser Permanente) and an internal browser-based Bitbucket repository management utility.",
        "Developed pharmacist dispensing and device management applications (McKesson) integrating barcode scanners, biometric readers, and receipt printers.",
        "Earned 'On The Spot' and 'Special Initiative' excellence awards plus 'Code Security Warrior' certification."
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
      summary: "Modular full-stack web applications and automated backend workflows supporting large-scale enterprise operations.",
      architectureNote: "Decoupled React + RTK Query frontend paired with Java/Spring and Python batch processing microservices for high-throughput operational reliability.",
      responsibilities: [
        "Architecting and delivering end-to-end frontend interfaces and backend microservices with full ownership from discovery to production.",
        "Designing and optimizing automated batch jobs and data pipelines for high-volume operational reliability.",
        "Partnering directly with cross-functional stakeholders to translate ambiguous business requirements into scalable engineering solutions.",
        "Driving frontend modernization, modular API integrations, and engineering quality standards across internal platforms."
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
      architectureNote: "Builder design pattern for brand-specific checkout composition backed by a Node.js security proxy server to isolate upstream commerce APIs.",
      responsibilities: [
        "Enhancing core checkout modules including billing address, shipping address, payment details, delivery dates, and loyalty reward redemption.",
        "Structuring modular, multi-brand checkout features using the Builder design pattern for maintainability and reuse.",
        "Implementing a dedicated Node.js proxy server layer to strengthen API security, protect customer data, and reduce checkout latency.",
        "Collaborating with product, UX, and backend commerce teams to drive measurable conversion lift across peak retail traffic."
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
      summary: "Consumer internet banking web application for DBS Taiwan built on Micro-Frontend (MFE) architecture.",
      architectureNote: "Domain-isolated Micro-Frontends with shared TypeScript design primitives, Redux-Saga async orchestration, and 90%+ unit test coverage.",
      responsibilities: [
        "Developing reusable UI components and Micro-Frontends across Account Summary (CASA), Foreign Exchange (FX), Remittance, Recurring Transfers, Loan Payments, and Investments.",
        "Integrating RESTful banking APIs and optimizing client-side application performance for high-volume customer traffic.",
        "Writing comprehensive unit tests with Jest, Enzyme, and React Testing Library to maintain 90%+ code coverage.",
        "Leading pull request reviews, Customer User Group (CUG) production rollouts, and technical knowledge-sharing huddles."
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
      summary: "Greenfield digital credit card onboarding journey paired with an enterprise Adobe Analytics telemetry framework.",
      architectureNote: "Zero-to-one React MFE onboarding funnel integrated with a standardized analytics wrapper for real-time funnel drop-off visibility.",
      responsibilities: [
        "Engineering end-to-end customer onboarding and KYC verification journeys using reusable React and Micro-Frontend components.",
        "Designing and implementing an organization-wide Adobe Analytics telemetry framework to track funnel conversion and guide engineering teams on usage.",
        "Integrating backend onboarding APIs and maintaining 90%+ automated unit test coverage across modules.",
        "Conducting code reviews and knowledge transition sessions on React, testing frameworks, and analytics instrumentation."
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
      summary: "Physician-facing medical record auditing SPA (Kaiser Permanente) and browser-based Git repository management tool.",
      architectureNote: "Dual SPA workflow pairing clinical auditing views with REST-driven Bitbucket file creation, editing, and merge operations.",
      responsibilities: [
        "Developing responsive medical record auditing interfaces for physicians using React, Redux, and AngularJS.",
        "Building an internal web utility for creating, editing, merging, and deleting files directly in Bitbucket version-control repositories.",
        "Consuming RESTful web services and ensuring seamless compatibility between frontend UI and server endpoints.",
        "Participating in stand-ups and requirement workshops with business analysts and client stakeholders."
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
      architectureNote: "Modular AngularJS SPA bridging browser workflows with local barcode scanners, biometric readers, and receipt printers.",
      responsibilities: [
        "Working on major modules of the product including device management, security, and user profile.",
        "Integrating peripheral hardware devices—including barcode scanners, receipt printers, and biometric readers—under the device module.",
        "Consuming RESTful backend services and debugging client- and server-side issues prior to production releases.",
        "Participating in discussions with business analysts, clients, and testing teams to refine enhancement requests."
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
      summary: "Reference architecture exploring low-overhead Model Context Protocol (MCP) servers and OAuth 2.0 / OIDC authorization for AI agents.",
      architectureNote: "Two-tier progressive tool discovery with compressed schemas and RFC 8693 scoped token exchange to cut token overhead and enforce least-privilege access.",
      responsibilities: [
        "Designed a two-tier lookup pattern and stripped semantic payloads to minimize LLM context token consumption in MCP servers.",
        "Modeled scoped OAuth 2.0 / OIDC token exchange and WebAuthn/Passkey patterns for governing autonomous agent tool execution.",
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
