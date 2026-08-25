import { MilestoneItem, SkillItem, OriginData, CurrentPursuit } from '../types';

export const PERSONAL_INFO = {
  name: "Alex Rivera",
  role: "Staff Design Engineer & Systems Architect",
  location: "San Francisco, CA & Remote",
  identityStatement: "I build high-frequency spatial interfaces, distributed frontend engines, and design systems where mathematical precision meets expressive human craft.",
  email: "alex.rivera.design@example.com",
  phone: "+1 (415) 890-3412",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://x.com",
  substack: "https://substack.com",
  bio: "Over 8+ years transforming complex distributed architecture into fluid, zero-latency user experiences across early-stage breakthroughs and hyperscale cloud infrastructure.",
};

export const ORIGIN_DATA: OriginData = {
  year: "2017 — 2018",
  title: "The First Spark",
  subtitle: "Where Curiosity Met the Silicon Canvas",
  story: "It began not in a lecture hall, but in a cramped dorm room tinkering with disassembled IBM mechanical keyboards and custom OpenGL fragment shaders. Frustrated by the sterile clunkiness of software tools, I obsessed over a single question: Why couldn't digital tools feel as tactile, responsive, and poetic as a well-tuned instrument?",
  sparkArtifacts: [
    {
      label: "B.S. in Computer Science & Human Interaction",
      detail: "UC Berkeley • Focus on Computer Graphics & Distributed Systems",
      icon: "GraduationCap"
    },
    {
      label: "First OSS Contribution",
      detail: "Hardware-accelerated canvas renderer with 60fps gesture physics",
      icon: "Sparkles"
    },
    {
      label: "The Breakthrough",
      detail: "Discovered that frontend performance is fundamentally an empathetic act",
      icon: "Flame"
    }
  ],
  codeSnippet: `// 2017: First Physics Particle Engine
function renderField(ctx: CanvasRenderingContext2D, t: number) {
  for (let i = 0; i < 1000; i++) {
    const angle = i * 0.1375 + t * 0.002;
    const r = Math.sqrt(i) * 6;
    ctx.fillStyle = \`hsl(\${(i + t * 20) % 360}, 80%, 65%)\`;
    ctx.fillRect(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, 2, 2);
  }
}`
};

export const MILESTONES: MilestoneItem[] = [
  {
    id: "milestone-1",
    chapterNumber: "01",
    year: "2019 — 2021",
    role: "Senior Systems & UI Engineer",
    company: "Vector Labs",
    location: "San Francisco, CA",
    tagline: "Taming Real-Time Telemetry at Scale",
    story: "Joined as the 4th engineer to architect the real-time observation plane for distributed edge networks. The challenge was severe: render 100,000 live streaming metric nodes simultaneously without dropping a single frame on consumer hardware. We re-engineered the canvas rendering pipeline using WebAssembly and WebGL shaders, achieving 16.6ms frame budgets and cutting memory footprints by 65%.",
    takeaway: "True speed is not about raw CPU power; it is about memory layout predictability and respecting browser render cycles.",
    direction: "left",
    skills: ["WebGL & Canvas", "TypeScript", "Rust / Wasm", "WebSockets", "Performance Profiling", "State Machines"],
    metrics: [
      { label: "Data Throughput", value: "100k pts/sec" },
      { label: "Frame Budget", value: "60 FPS solid" },
      { label: "Memory Reduction", value: "-65%" }
    ],
    visualType: "telemetry"
  },
  {
    id: "milestone-2",
    chapterNumber: "02",
    year: "2021 — 2023",
    role: "Founding Design Technologist",
    company: "Chronos AI",
    location: "New York / Remote",
    tagline: "Inventing the Infinite Generative Canvas",
    story: "As generative AI surfaced, existing chat interfaces felt rigidly constrained. I conceived and built Chronos's flagship infinite node-graph workspace from zero to 250,000 active creators. Blending fluid gestural physics with spatial canvas layouts, we turned non-deterministic neural model outputs into tangible, branchable mind-maps.",
    takeaway: "When the underlying technology is magical but uncertain, user interface clarity and undoable velocity become the user's primary source of trust.",
    direction: "scale",
    skills: ["React 19 & Concurrent Mode", "Spatial Canvas", "Motion Physics", "Graph Algorithms", "Interaction Design", "Multi-modal AI UX"],
    metrics: [
      { label: "Active Creators", value: "250K+" },
      { label: "Interaction Latency", value: "<12ms" },
      { label: "App Store Rating", value: "4.9 / 5.0" }
    ],
    visualType: "workflow"
  },
  {
    id: "milestone-3",
    chapterNumber: "03",
    year: "2023 — 2025",
    role: "Staff Design Systems Architect",
    company: "Apex Cloud Infrastructure",
    location: "San Francisco, CA",
    tagline: "Unifying 42 Enterprise Product Surfaces",
    story: "Apex's engineering velocity was stalling under fragmented design debt across 42 enterprise cloud micro-frontends. I founded and led the Core Systems Guild, authoring a unified token compiler, headless accessibility primitives, and automated AST-based migration codemods that unblocked 300+ product engineers.",
    takeaway: "A great design system is not a component library; it is a shared organizational vocabulary backed by deterministic compiler guarantees.",
    direction: "right",
    skills: ["Design Systems", "AST Codemods", "WCAG 2.2 AAA a11y", "Tailwind Architecture", "Monorepo Tooling", "Cross-Functional Leadership"],
    metrics: [
      { label: "Product Surfaces", value: "42 Unified" },
      { label: "Layout Shifts (CLS)", value: "0.001 avg" },
      { label: "Cycle Time Drop", value: "-78%" }
    ],
    visualType: "tokens"
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // Core Architecture
  {
    name: "React 19 & Next.js",
    category: "core",
    level: 96,
    experienceYears: "7+ yrs",
    description: "Server components, concurrent rendering, state isolation, and zero-bundle hydration strategies.",
    iconName: "Layers",
    featured: true
  },
  {
    name: "TypeScript Deep Generics",
    category: "core",
    level: 95,
    experienceYears: "8+ yrs",
    description: "Type-level arithmetic, schema validation inference, AST analysis, and resilient compiler pipelines.",
    iconName: "Code2",
    featured: true
  },
  {
    name: "Web Performance & Profiling",
    category: "core",
    level: 94,
    experienceYears: "6+ yrs",
    description: "Frame timeline profiling, memory leak tracking, GC optimization, and Core Web Vitals mastery.",
    iconName: "Zap",
    featured: true
  },

  // Spatial & Interaction
  {
    name: "Framer Motion & Physics",
    category: "spatial",
    level: 98,
    experienceYears: "6+ yrs",
    description: "Spring dynamics, gestural spatial transforms, layout animations, and fluid scroll-linked triggers.",
    iconName: "Activity",
    featured: true
  },
  {
    name: "WebGL, Shaders & Canvas",
    category: "spatial",
    level: 88,
    experienceYears: "5+ yrs",
    description: "GPU pipeline shaders, instanced mesh rendering, high-density particle systems, and 2D canvas.",
    iconName: "Cpu",
    featured: true
  },
  {
    name: "Spatial & Infinite Workspaces",
    category: "spatial",
    level: 92,
    experienceYears: "4+ yrs",
    description: "Bespoke camera matrices, infinite pan/zoom quadtrees, spatial indexing, and node connection physics.",
    iconName: "Compass"
  },

  // Systems & Tooling
  {
    name: "Atomic Design Systems",
    category: "systems",
    level: 96,
    experienceYears: "6+ yrs",
    description: "Design token compilers, multi-brand theming, semantic contrast mathematics, and Figma API sync.",
    iconName: "Palette",
    featured: true
  },
  {
    name: "Rust & WebAssembly",
    category: "systems",
    level: 82,
    experienceYears: "3+ yrs",
    description: "High-throughput data parsing, image transformation kernels, and memory-safe compute offloading.",
    iconName: "Boxes"
  },
  {
    name: "Micro-Frontends & Monorepos",
    category: "systems",
    level: 90,
    experienceYears: "5+ yrs",
    description: "Turborepo, Nx, Module Federation, module boundaries, and dependency graph isolation.",
    iconName: "Network"
  },

  // Craft & Standards
  {
    name: "Tailwind CSS Architecture",
    category: "craft",
    level: 98,
    experienceYears: "6+ yrs",
    description: "Tailwind v4 theme variables, container queries, fluid typography clamps, and design tokens.",
    iconName: "Sparkles",
    featured: true
  },
  {
    name: "Accessible UX (WCAG AAA)",
    category: "craft",
    level: 94,
    experienceYears: "7+ yrs",
    description: "Keyboard traps prevention, live region management, contrast algorithms, and assistive device testing.",
    iconName: "Eye"
  },
  {
    name: "Interaction Micro-Copywriting",
    category: "craft",
    level: 90,
    experienceYears: "6+ yrs",
    description: "Narrative feedback states, human-centered error guidance, and editorial technical documentation.",
    iconName: "BookOpen"
  }
];

export const CURRENT_PURSUITS: CurrentPursuit[] = [
  {
    title: "Spatial Agentic IDEs",
    category: "R&D Prototype",
    description: "Exploring multi-agent collaborative canvases where models and human developers co-edit live AST trees in real-time.",
    status: "In Progress",
    progress: 75
  },
  {
    title: "Local-First Zero-Sync Storage",
    category: "Open Source Engine",
    description: "Authoring an ultra-lightweight SQLite-Wasm hybrid sync protocol for latency-critical creative tools.",
    status: "Shipping Soon",
    progress: 90
  },
  {
    title: "Designing for Non-Deterministic AI",
    category: "Writing / Monograph",
    description: "An editorial collection of interaction patterns when user input is fluid and AI responses have probabilistic bounds.",
    status: "Researching",
    progress: 45
  }
];

export const TESTIMONIALS = [
  {
    quote: "Alex operates in the rare stratosphere where deep low-level rendering architecture meets immaculate visual taste. A force multiplier for any product team.",
    author: "Elena Rostova",
    role: "VP of Product at Chronos AI"
  },
  {
    quote: "The design system Alex built for us didn't just unify our apps; it literally changed the cultural velocity of our 300+ engineering org.",
    author: "Marcus Vance",
    role: "CTO at Apex Cloud"
  }
];
