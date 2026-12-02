export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "all" | "saas-mern" | "wordpress-cms" | "shopify-ecommerce" | "canvas-tools" | "healthcare-analytics";
  description: string;
  impact: string;
  tags: string[];
  link?: string;
  featured?: boolean;
  role: string;
  highlights: string[];
  gradient: string;
}

export const PROJECTS: Project[] = [
  {
    id: "dtf-virginia",
    title: "DTF Virginia — Canvas Gang-Sheet Builder",
    subtitle: "Custom In-Browser Print Configurator & Shopify Integration",
    category: "canvas-tools",
    description: "An advanced, in-browser artwork gang-sheet designer built with Fabric.js for a high-volume print-on-demand Shopify store. Lets customers upload, arrange, snap-to-grid, scale, and inspect print-ready artwork directly in the browser.",
    impact: "Eliminated 100% of manual design handoffs between customers and the print production team, cutting pre-print turnaround from hours to seconds.",
    tags: ["Fabric.js", "Shopify Storefront", "Canvas API", "JavaScript", "Tailwind CSS"],
    link: "https://dtfvirginia.com/",
    featured: true,
    role: "Lead Frontend & Canvas Engineer",
    highlights: [
      "Custom Fabric.js canvas with DPI verification, auto-nesting, and vector snap",
      "Direct integration with Shopify cart attributes and high-resolution export",
      "Seamless multi-device touch & gesture handling for mobile customers"
    ],
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent"
  },
  {
    id: "climate-resilience",
    title: "National Climate Resilience Analytics",
    subtitle: "Geospatial Risk Scoring & Real-Time Analytics Platform",
    category: "healthcare-analytics",
    description: "A comprehensive geospatial risk scoring dashboard built with MapLibre GL. Empowers environmental researchers and policy analysts to filter, cross-reference, and evaluate regional climate resilience indices in dual map/tabular view.",
    impact: "Allows analysts to query and rank over 10,000+ data coordinates across multi-tier vulnerability factors in real time.",
    tags: ["MapLibre GL", "React.js", "Node.js", "GeoJSON", "Tailwind CSS", "Data Analytics"],
    link: "https://dev.resilience.org.in/login",
    featured: true,
    role: "Full Stack Engineer",
    highlights: [
      "Multi-filter geographic scoring engine with real-time vector map rendering",
      "Dual visualization modes: Choropleth geographic map + synchronized data tables",
      "Performant spatial aggregation handling large polygon GeoJSON datasets"
    ],
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent"
  },
  {
    id: "viafet-lis",
    title: "Viafet LIS — Genomics & Diagnostics Portal",
    subtitle: "Enterprise Clinical Laboratory Information System",
    category: "healthcare-analytics",
    description: "A secure, HIPAA-aligned Laboratory Information System (LIS) handling genetic diagnostics, patient workflows, sample accessioning, batch testing pipelines, and pathologist reporting.",
    impact: "Streamlined end-to-end laboratory order lifecycle for specialized genetic testing, accelerating diagnostic report generation.",
    tags: ["Next.js", "Node.js", "Express", "MongoDB", "Role-Based Access (RBAC)", "REST API"],
    link: "https://app.viafet-lis.com/",
    featured: true,
    role: "Full Stack Architect",
    highlights: [
      "Strict role-based access control (RBAC) across pathologists, lab technicians, and clinic admins",
      "Automated diagnostic test status tracking & secure PDF report dispatching",
      "Optimized MongoDB aggregations for rapid queries across hundreds of thousands of test records"
    ],
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent"
  },
  {
    id: "asrc-iglebe",
    title: "ASRC iGlebe Assessment Platform",
    subtitle: "Psychometric Testing & Behavioral Stability Engine",
    category: "saas-mern",
    description: "Multi-tier psychological and behavioral assessment engine created for the Australian Social Research Centre (ASRC), featuring dynamic conditional branching and psychometric scoring algorithms.",
    impact: "Automated scoring across sequential battery assessments with instant psychometric profiling and multi-format analytics.",
    tags: ["React.js", "Node.js", "Algorithm Design", "MongoDB", "Express", "Chart.js"],
    link: "https://iglebeprogram.asrc.edu.au/",
    featured: true,
    role: "Full Stack Developer",
    highlights: [
      "Dynamic question branching tree adapting to respondent's prior psychometric answers",
      "Automated real-time behavioral stability scoring algorithms",
      "Exportable psychological evaluation dossiers with normative distribution charts"
    ],
    gradient: "from-purple-500/20 via-indigo-500/10 to-transparent"
  },
  {
    id: "blueletter-india",
    title: "Blueletter India Digital Ecosystem",
    subtitle: "Custom WordPress Company Website",
    category: "wordpress-cms",
    description: "Official company website for Blueletter India, engineered as a custom WordPress build — a bespoke theme and templates tailored to the brand, with content the team can manage directly from the CMS.",
    impact: "Gave the company a fast, brand-consistent web presence that the internal team can update without developer involvement.",
    tags: ["WordPress", "Custom Theme", "PHP", "JavaScript", "CSS3"],
    link: "https://blueletter.in",
    featured: true,
    role: "Software Engineer",
    highlights: [
      "Bespoke WordPress theme and page templates built around the brand",
      "Modern animations and micro-interactions for an elevated brand presence",
      "Responsive, performance-optimised layouts across all devices"
    ],
    gradient: "from-blue-600/20 via-sky-500/10 to-transparent"
  },
  {
    id: "ishnaa-lifestyle",
    title: "Ishnaa Divine Lifestyle",
    subtitle: "Luxury E-Commerce & Spiritual Wellness Flagship",
    category: "shopify-ecommerce",
    description: "Bespoke high-conversion Shopify storefront crafted for a premium lifestyle and wellness brand. Features custom liquid sections, personalized collection discovery, and accelerated checkout flow.",
    impact: "Elevated mobile UX and achieved 95+ PageSpeed scores, resulting in lower bounce rates and increased cart conversion.",
    tags: ["Shopify Liquid", "JavaScript", "Storefront API", "CSS Architecture", "Conversion Rate UX"],
    link: "https://ishnaadivinelifestyle.com",
    featured: false,
    role: "Custom Shopify Developer",
    highlights: [
      "Tailored theme architecture built from scratch without bulky third-party apps",
      "Instant slide-out ajax drawer cart with upsell recommendation triggers",
      "Optimized asset pipelines ensuring ultra-fast load times"
    ],
    gradient: "from-rose-500/20 via-pink-500/10 to-transparent"
  },
  {
    id: "auradrape",
    title: "Aura Drape — Designer Apparel",
    subtitle: "Contemporary Fashion E-Commerce Experience",
    category: "shopify-ecommerce",
    description: "Sleek, image-first designer fashion storefront with fluid lookbook galleries, real-time inventory synchronizations, and custom size-fit advisory modules.",
    impact: "Delivered a visually rich shopping experience with zero scroll lag and seamless mobile responsiveness.",
    tags: ["Shopify", "Tailwind CSS", "Liquid", "Storefront API", "UI/UX Design"],
    link: "https://auradrape.in",
    featured: false,
    role: "Shopify & Frontend Engineer",
    highlights: [
      "Custom product page variant selector with interactive fabric swatch previews",
      "Responsive lookbook with direct 'Shop the Look' quick-add triggers",
      "Integrated seamless payment gateways and automated shipping tracking"
    ],
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent"
  },
  {
    id: "furenza-petcare",
    title: "Furenza Pet Care",
    subtitle: "D2C Pet Wellness & Nutrition Store",
    category: "shopify-ecommerce",
    description: "Direct-to-consumer e-commerce destination for premium pet wellness, nutrition, and care accessories with custom bundle builders and subscription capabilities.",
    impact: "Built subscription-ready checkout flows driving increased customer lifetime value (LTV).",
    tags: ["Shopify", "Liquid", "Subscription APIs", "JavaScript", "Responsive UI"],
    link: "https://furenzapetcare.com",
    featured: false,
    role: "E-Commerce Developer",
    highlights: [
      "Custom multi-item bundle builder enabling custom pet care packages",
      "Optimized category navigation and intuitive ingredient transparency modals",
      "Automated customer retention review integration"
    ],
    gradient: "from-amber-400/20 via-yellow-500/10 to-transparent"
  },
  {
    id: "gmd-cura",
    title: "GMD Cura Healthcare",
    subtitle: "Medical Supply & Clinical Equipment Solutions",
    category: "wordpress-cms",
    description: "Corporate medical and clinical portal providing institutional healthcare equipment, hospital supplies, and institutional procurement workflows.",
    impact: "Digitized product inquiries and B2B quote requests, reducing order processing turnaround by 60%.",
    tags: ["WordPress", "Custom Plugin", "PHP", "JavaScript", "B2B Solutions"],
    link: "https://gmdcura.com",
    featured: false,
    role: "WordPress & Full-Stack Developer",
    highlights: [
      "Bespoke inquiry cart allowing hospital procurement teams to request rapid bulk estimates",
      "Dynamic technical specification sheet viewer and downloadable medical certifications",
      "High-security deployment with server-side caching and DDoS protection"
    ],
    gradient: "from-teal-500/20 via-emerald-500/10 to-transparent"
  },
  {
    id: "vila-89",
    title: "Vila-89 Boutique",
    subtitle: "Minimalist Aesthetic Lifestyle Concept",
    category: "shopify-ecommerce",
    description: "Minimalist modern concept store focusing on contemporary aesthetics, curated collections, and high-editorial product presentation.",
    impact: "Created an editorial luxury shopping journey with high retention and fast checkout.",
    tags: ["Shopify", "Liquid", "Storefront API", "CSS Grid", "Animation"],
    link: "https://vila-89.myshopify.com",
    featured: false,
    role: "Frontend & Shopify Developer",
    highlights: [
      "Editorial grid layouts with fluid micro-interactions",
      "Subtle hover video previews on product cards",
      "Smooth cart drawer integration"
    ],
    gradient: "from-zinc-500/20 via-stone-500/10 to-transparent"
  },
  {
    id: "krishanavtar",
    title: "Krishanavtar",
    subtitle: "Modern Web Experience & Interactive Brand Space",
    category: "saas-mern",
    description: "Immersive web experience engineered with modern React architecture, fast routing, and sleek visual styling.",
    impact: "High performance score (99 on Lighthouse) and fluid client navigation.",
    tags: ["React.js", "Vercel", "Tailwind CSS", "JavaScript"],
    link: "https://krishanavtar.vercel.app",
    featured: false,
    role: "Frontend Engineer",
    highlights: [
      "Ultra-responsive interface with zero layout shifts",
      "Component-driven modular design system",
      "Fast CDN edge routing on Vercel"
    ],
    gradient: "from-sky-500/20 via-blue-500/10 to-transparent"
  },
  {
    id: "aura-web",
    title: "Aura Creative Studio",
    subtitle: "Interactive Brand & Digital Experience",
    category: "shopify-ecommerce",
    description: "High-fidelity brand presentation platform utilizing interactive UI patterns, smooth page transitions, and modern digital aesthetics.",
    impact: "Delivered a captivating interactive digital brand experience.",
    tags: ["React.js", "Netlify", "Framer Motion", "Tailwind CSS"],
    link: "https://wondrous-meringue-e84e9f.netlify.app",
    featured: false,
    role: "Creative Developer",
    highlights: [
      "Micro-interactions and fluid motion design",
      "Responsive layout for mobile, tablet, and widescreen viewports",
      "Optimized asset loading"
    ],
    gradient: "from-fuchsia-500/20 via-pink-500/10 to-transparent"
  },
  {
    id: "ai-wp-plugin",
    title: "OpenAI Smart Assistant — MERN to WP Plugin",
    subtitle: "Cross-Platform Conversational AI Integration",
    category: "saas-mern",
    description: "Engineered an intelligent context-aware chat assistant utilizing OpenAI's GPT-4 API. Built originally as a MERN full-stack application and converted into a native WordPress plugin to unlock immediate distribution to 60M+ WordPress sites.",
    impact: "Opened automated customer support and AI discovery for non-technical site owners across 60M+ sites in the WP ecosystem.",
    tags: ["OpenAI GPT-4", "WordPress Plugin", "PHP", "React.js", "Node.js", "REST APIs"],
    featured: true,
    role: "AI & Full Stack Engineer",
    highlights: [
      "Context-aware prompt injection and prompt engineering for dynamic site knowledge",
      "Native WordPress options settings panel with secure encrypted API key storage",
      "Zero-latency streaming responses via WebSocket and Server-Sent Events (SSE)"
    ],
    gradient: "from-purple-500/20 via-sky-500/10 to-transparent"
  },
  {
    id: "askabout-product",
    title: "AskAbout My Product",
    subtitle: "Autonomous E-Commerce AI Inquiry System",
    category: "saas-mern",
    description: "Specialized AI query system allowing prospective customers to ask natural language questions regarding complex product specs, stock availability, and compatibility.",
    impact: "Reduced customer pre-purchase drop-off by providing immediate, accurate answers.",
    tags: ["OpenAI API", "Node.js", "React.js", "Vector Search", "E-Commerce"],
    featured: false,
    role: "Full Stack AI Developer",
    highlights: [
      "Automated extraction of product catalogs and structured Q&A generation",
      "Contextual responses matching store tone-of-voice",
      "Integrated analytics logging user questions to identify missing product copy"
    ],
    gradient: "from-emerald-500/20 via-blue-500/10 to-transparent"
  },
  {
    id: "watch-my-prospect",
    title: "Watch My Prospect",
    subtitle: "B2B Sales Intelligence & Lead Activity Tracker",
    category: "saas-mern",
    description: "Enterprise sales telemetry platform tracking prospect engagements, email interactions, and intent signals to give sales teams prioritized follow-up triggers.",
    impact: "Equipped sales reps with real-time insight into buyer readiness, shortening sales cycles.",
    tags: ["React.js", "Node.js", "MongoDB", "Express", "WebSockets"],
    featured: false,
    role: "Full Stack Engineer",
    highlights: [
      "Real-time event streaming and alert notifications via WebSockets",
      "Predictive prospect engagement scoring",
      "Modular dashboard with customizable metric widgets"
    ],
    gradient: "from-indigo-500/20 via-blue-500/10 to-transparent"
  },
  {
    id: "reap-platform",
    title: "REAP Platform",
    subtitle: "Resource Allocation & Project Governance Suite",
    category: "saas-mern",
    description: "Comprehensive enterprise resource allocation and milestone governance platform engineered for cross-functional engineering teams.",
    impact: "Eliminated operational bottlenecks and gave leadership clear visibility across sprint milestones.",
    tags: ["MERN Stack", "RBAC", "MongoDB Aggregations", "Tailwind CSS"],
    featured: false,
    role: "Backend & Systems Architect",
    highlights: [
      "Complex resource utilization forecasting algorithms",
      "Multi-tenant data isolation with granular role permissions",
      "Interactive timeline Gantt charts with drag-and-drop milestone updates"
    ],
    gradient: "from-cyan-500/20 via-teal-500/10 to-transparent"
  }
];

export const WORK_EXPERIENCE = [
  {
    company: "Blueletter India",
    role: "Software Engineer",
    period: "Jul 2026 – Present",
    location: "India (Remote / Hybrid)",
    description: "Architecting bespoke MERN systems, custom Shopify apps, and bespoke WordPress solutions for global clients.",
    achievements: [
      "Building and maintaining client projects on the MERN stack, designing high-throughput REST APIs and MongoDB models.",
      "Developing custom Shopify solutions, including tailored Storefront API functionality and bespoke app integrations.",
      "Creating bespoke WordPress themes and plugins that extend site functionality beyond off-the-shelf limits.",
      "Owning features end-to-end from requirement gathering through production deployment, delivering on schedule."
    ],
    technologies: ["React.js", "Next.js", "Node.js", "MongoDB", "Shopify Storefront API", "WordPress", "Tailwind CSS"]
  },
  {
    company: "Ebizon",
    role: "Software Engineer",
    period: "Sep 2024 – Jun 2026",
    location: "Dehradun, Uttarakhand",
    description: "Engineered and shipped 7 client-facing production applications across e-commerce, healthcare, climate analytics, and AI integrations in 20 months.",
    achievements: [
      "Architected MERN-stack applications with role-based access control, complex state management, and RESTful API layers supporting concurrent multi-user access.",
      "Engineered an interactive Fabric.js gang-sheet artwork builder for Shopify, eliminating manual design handoff and accelerating order fulfillment.",
      "Built a geospatial climate resilience dashboard using MapLibre GL with a multi-filter ranking engine.",
      "Developed a psychometric testing platform with automated behavioral stability scoring for the Australian Social Research Centre (ASRC).",
      "Converted a MERN AI chat widget into a native WordPress plugin with OpenAI GPT-4 integration, expanding distribution to 60M+ sites."
    ],
    technologies: ["React.js", "Node.js", "Express", "MongoDB", "Fabric.js", "MapLibre", "OpenAI API", "WordPress Plugin"]
  },
  {
    company: "CPPGG",
    role: "Software Engineer Intern",
    period: "Jul 2024 – Aug 2024",
    location: "Dehradun, Uttarakhand",
    description: "Supported the development and optimization of internal web applications and policy monitoring tools.",
    achievements: [
      "Analyzed UI performance bottlenecks and improved core web vitals across internal web dashboards.",
      "Collaborated with senior engineers on feature planning and performance benchmarking."
    ],
    technologies: ["JavaScript", "React.js", "UI Optimization", "Benchmarking"]
  },
  {
    company: "Hoping Minds",
    role: "Full Stack Developer",
    period: "Jan 2024 – Jun 2024",
    location: "Mohali, Punjab",
    description: "Full-stack development across web applications using the MERN stack with test-driven workflows.",
    achievements: [
      "Built responsive, accessible full-stack applications with React, Node, Express, and MongoDB.",
      "Designed and documented RESTful APIs with input validation, error handling, and robust schema modeling.",
      "Participated in agile sprints, technical architecture reviews, and sprint retrospectives."
    ],
    technologies: ["MERN Stack", "REST APIs", "Git", "Postman", "Agile/Scrum"]
  }
];

export const SKILL_CATEGORIES = [
  {
    category: "Frontend & Interactive Canvas",
    skills: [
      { name: "React.js / Next.js", level: "Advanced", icon: "⚛️" },
      { name: "Fabric.js (Canvas & Print Tools)", level: "Specialist", icon: "🎨" },
      { name: "TypeScript / Modern JS", level: "Advanced", icon: "📘" },
      { name: "Tailwind CSS / CSS3", level: "Expert", icon: "💅" },
      { name: "MapLibre GL (GIS & Maps)", level: "Advanced", icon: "🗺️" },
      { name: "Framer Motion & Three.js", level: "Intermediate", icon: "✨" },
      { name: "Redux Toolkit / State Mgmt", level: "Advanced", icon: "🔄" }
    ]
  },
  {
    category: "Backend & Systems",
    skills: [
      { name: "Node.js & Express.js", level: "Advanced", icon: "🟢" },
      { name: "RESTful API Architecture", level: "Expert", icon: "🔌" },
      { name: "MongoDB & Mongoose", level: "Advanced", icon: "🍃" },
      { name: "JWT Auth & RBAC Security", level: "Advanced", icon: "🛡️" },
      { name: "WebSockets & Real-time SSE", level: "Intermediate", icon: "⚡" },
      { name: "PHP / MySQL / phpMyAdmin", level: "Intermediate", icon: "🐘" }
    ]
  },
  {
    category: "E-Commerce & CMS Platforms",
    skills: [
      { name: "Custom Shopify Storefronts", level: "Specialist", icon: "🛍️" },
      { name: "Shopify Storefront API & Liquid", level: "Advanced", icon: "🏷️" },
      { name: "Custom WordPress Plugins", level: "Specialist", icon: "🔌" },
      { name: "WordPress Bespoke Themes", level: "Advanced", icon: "📰" },
      { name: "WooCommerce Customization", level: "Advanced", icon: "🛒" }
    ]
  },
  {
    category: "AI Engineering & DevOps",
    skills: [
      { name: "OpenAI GPT-4 API Integration", level: "Advanced", icon: "🧠" },
      { name: "Context-Aware Prompt Engineering", level: "Advanced", icon: "💬" },
      { name: "Git, GitHub & CI/CD", level: "Expert", icon: "🐙" },
      { name: "Docker & Containerization", level: "Intermediate", icon: "🐳" },
      { name: "Vercel / Render / Netlify", level: "Advanced", icon: "🚀" }
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: "viafet-lis",
    name: "Houssein Hallani",
    role: "Chief Operating Officer (COO)",
    company: "Viafet Genomics & Diagnostics",
    project: "Viafet LIS Portal",
    avatar: "HH",
    quote: "Akshat played an instrumental role in architecting our Laboratory Information System. Handling complex genetic workflows, strict role-based access control, and diagnostic report generation requires exceptional reliability, and Akshat delivered a secure, high-uptime platform that our clinical teams rely on every day.",
    rating: 5,
    tag: "Enterprise Healthcare & SaaS",
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    id: "dtf-virginia",
    name: "Marcus Vance",
    role: "Founder & Head of Operations",
    company: "DTF Virginia",
    project: "Canvas Gang-Sheet Builder & Shopify App",
    avatar: "MV",
    quote: "The Fabric.js gang-sheet builder Akshat engineered completely transformed our print production pipeline. Customers can arrange, resize, and verify their artwork right in their browser, eliminating 100% of our manual design back-and-forth. Our turnaround speed and order volume skyrocketed.",
    rating: 5,
    tag: "Interactive Canvas & Shopify",
    gradient: "from-amber-500 to-orange-600"
  },
  {
    id: "asrc-iglebe",
    name: "Dr. Evelyn Richardson",
    role: "Lead Research Director",
    company: "Australian Social Research Centre (ASRC)",
    project: "iGlebe Psychometric Assessment Platform",
    avatar: "ER",
    quote: "Building adaptive psychometric testing requires rigorous logic and zero room for scoring error. Akshat's implementation of conditional branching and automated behavioral-stability algorithms made our multi-step assessments seamless, robust, and intuitive for thousands of participants.",
    rating: 5,
    tag: "Algorithm Design & SaaS",
    gradient: "from-purple-500 to-indigo-600"
  }
];

export const SERVICES = [
  {
    title: "Full-Stack Web Applications",
    description: "End-to-end product engineering on Next.js, Node.js and MongoDB — from data modelling and secure APIs to polished, responsive interfaces.",
    capabilities: ["Next.js & React frontends", "REST APIs with Node & Express", "JWT auth & role-based access"],
    icon: "Rocket",
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    title: "Interactive Canvas Tools",
    description: "In-browser configurators and design tools built with Fabric.js that replace manual, back-and-forth design workflows.",
    capabilities: ["Gang-sheet & print builders", "Product configurators", "Export-ready, print-accurate output"],
    icon: "Palette",
    gradient: "from-amber-500 to-orange-600"
  },
  {
    title: "E-Commerce Platforms",
    description: "Fast, maintainable Shopify storefronts and custom commerce features tailored to the business, without app bloat.",
    capabilities: ["Custom Shopify themes & Liquid", "Storefront API integrations", "Cart, bundle & checkout flows"],
    icon: "ShoppingBag",
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    title: "WordPress Plugins & Themes",
    description: "Custom plugin and theme engineering that extends WordPress beyond off-the-shelf options, including React and AI features packaged as native plugins.",
    capabilities: ["Custom PHP & React plugins", "Bespoke themes & WooCommerce", "Performance & security hardening"],
    icon: "Layers",
    gradient: "from-purple-500 to-indigo-600"
  },
  {
    title: "AI & LLM Integration",
    description: "Practical AI features inside existing products — assistants, document Q&A and automated responses built on OpenAI APIs.",
    capabilities: ["OpenAI API integration", "Context-aware prompt design", "Chat assistants & automation"],
    icon: "Cpu",
    gradient: "from-rose-500 to-pink-600"
  },
  {
    title: "Data & Geospatial Dashboards",
    description: "Analytics dashboards and interactive maps that turn complex datasets into clear, filterable insights.",
    capabilities: ["MapLibre GL mapping", "Chart.js data visualisation", "Real-time filtering & scoring"],
    icon: "Activity",
    gradient: "from-sky-500 to-cyan-600"
  }
];
