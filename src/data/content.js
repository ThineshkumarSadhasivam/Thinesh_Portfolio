/**
 * Single source of truth for all portfolio copy, links, and mockup data.
 * Everything below uses clearly marked placeholder/mockup entries so you can
 * swap in your real details, URLs, and assets in one place.
 */
const content = {
  name: "Your Name",
  initials: "YN",
  role: "Designer & developer",
  tagline: "Interfaces, systems, and products built with care.",
  location: "Your City, Country",
  timezone: "UTC+05:30",
  email: "hello@example.com",
  availability: "Open for collaborations",
  resumeUrl: "#contact", // Replace with "/resume.pdf" or external resume link
  portrait: {
    src: "/portrait.svg",
    alt: "Stylized cut-out placeholder. Replace public/portrait.svg with a transparent PNG of yourself.",
  },
  socials: [
    {
      label: "Email",
      handle: "hello@example.com",
      href: "mailto:hello@example.com",
    },
    {
      label: "LinkedIn",
      handle: "in/your-handle",
      href: "https://www.linkedin.com/",
    },
    {
      label: "GitHub",
      handle: "@your-handle",
      href: "https://github.com/",
    },
    {
      label: "X / Twitter",
      handle: "@your-handle",
      href: "https://x.com/",
    },
    {
      label: "Dribbble",
      handle: "your-handle",
      href: "https://dribbble.com/",
    },
  ],
  nav: [
    { id: "hero", label: "Hero" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "certificates", label: "Certificates" },
    { id: "journey", label: "Journey" },
    { id: "contact", label: "Contact" },
  ],
  hero: {
    index: "01",
    label: "Hero",
    word: "PORTFOLIO",
    kicker: "Selected work",
    lede: "Projects, practice, and the long way round.",
    primaryCta: { label: "View Projects", href: "#projects" },
    secondaryCta: { label: "Get in Touch", href: "#contact" },
  },
  about: {
    index: "02",
    label: "About",
    heading: "About",
    kicker: "Profile & Approach",
    headline: "Turning messy ideas into sharp, durable digital work.",
    paragraphs: [
      "Replace this with a short introduction: who you are, what you make, and the kind of problems you enjoy untangling. Right now this portfolio is wired with mockup data so every section and link works end to end.",
      "I bridge visual design and front-end engineering — sketching fast, prototyping in real code, and shipping interfaces that feel crisp on every screen. Replace this line with how you work with teams, tools, or constraints.",
    ],
    stats: [
      { value: "04+", label: "Years building" },
      { value: "18", label: "Shipped projects" },
      { value: "06", label: "Industries touched" },
      { value: "100%", label: "Mockup ready" },
    ],
    principles: [
      {
        index: "01",
        title: "Clarity first",
        detail:
          "Structure, type scale, and pacing do the heavy lifting before decoration ever enters the frame.",
      },
      {
        index: "02",
        title: "Build in the medium",
        detail:
          "Interactive prototypes reveal edge cases early and keep design decisions grounded in real browser behavior.",
      },
      {
        index: "03",
        title: "Details compound",
        detail:
          "Tight spacing, keyboard navigation, accessible contrast, and purposeful motion turn good tools into memorable ones.",
      },
    ],
    links: [
      { label: "See Selected Work", href: "#projects" },
      { label: "Read My Journey", href: "#journey" },
      { label: "Download CV", href: "#contact", note: "Mockup link" },
    ],
  },
  projects: {
    index: "03",
    label: "Projects",
    heading: "Projects",
    kicker: "Selected Archive",
    lede: "A curated set of mockup case studies wired with filters, previews, and external link-ups. Swap any entry in src/data/content.js.",
    categories: ["All", "Product", "Web", "Brand", "Systems"],
    items: [
      {
        id: "atlas-workspace",
        title: "Atlas Workspace",
        year: "2026",
        category: "Product",
        role: "Product design & front-end build",
        client: "Mockup Studio Co.",
        duration: "10 weeks",
        summary:
          "A keyboard-first project cockpit uniting sprint planning, live specs, and release notes in one calm dark workspace.",
        tags: ["React", "TypeScript", "Design systems"],
        skills: ["React", "JavaScript", "Design systems", "Interface"],
        accentLabel: "ATLAS / 01",
        pattern: "grid",
        liveUrl: "https://example.com/atlas-workspace",
        repoUrl: "https://github.com/your-handle/atlas-workspace",
        caseStudy: {
          overview:
            "Mockup overview: Teams were juggling four disconnected tools to track roadmap milestones. Atlas brings planning, docs, and status into a single structured grid.",
          challenge:
            "Reduce visual noise for power users while keeping high-density timelines and status badges scannable on laptop screens.",
          approach:
            "Designed a modular token system, built reusable command-palette primitives in React, and prototyped fluid drag-and-drop transitions early.",
          outcomes: [
            { metric: "42%", label: "Faster status updates" },
            { metric: "1.4k", label: "Beta teams onboarded" },
            { metric: "99", label: "Lighthouse accessibility" },
          ],
          deliverables: [
            "Design system & Figma tokens",
            "Interactive web app prototype",
            "Documentation & component specs",
          ],
        },
      },
      {
        id: "kestrel-editorial",
        title: "Kestrel Editorial",
        year: "2025",
        category: "Web",
        role: "Creative direction & UI engineering",
        client: "Kestrel Journal (Mockup)",
        duration: "6 weeks",
        summary:
          "Long-form digital magazine with dramatic condensed typography, scroll-choreographed chapters, and instant archive search.",
        tags: ["React", "GSAP", "Typography"],
        skills: ["Typography", "CSS", "Motion", "Prototyping"],
        accentLabel: "KESTREL / 02",
        pattern: "editorial",
        liveUrl: "https://example.com/kestrel-editorial",
        repoUrl: "https://github.com/your-handle/kestrel-editorial",
        caseStudy: {
          overview:
            "Mockup overview: Kestrel needed an online reading experience with the presence of a printed monograph and the speed of a static site.",
          challenge:
            "Balance expressive display headings and generous editorial margins with fast mobile load times and zero layout shift.",
          approach:
            "Paired a variable sans with oversized poster headings, engineered progressive ScrollTrigger reveals, and authored a fluid responsive grid.",
          outcomes: [
            { metric: "3.2x", label: "Average reading time" },
            { metric: "0.7s", label: "First contentful paint" },
            { metric: "+64%", label: "Newsletter sign-ups" },
          ],
          deliverables: [
            "Art direction & type system",
            "Article template & archive filter",
            "Motion spec & GSAP choreography",
          ],
        },
      },
      {
        id: "solis-identity",
        title: "Solis Audio",
        year: "2025",
        category: "Brand",
        role: "Brand identity & launch site",
        client: "Solis Acoustics (Mockup)",
        duration: "8 weeks",
        summary:
          "Visual identity, packaging direction, and interactive product launch site for a boutique studio-monitor manufacturer.",
        tags: ["Identity", "Web", "CSS"],
        skills: ["Typography", "Interface", "CSS", "Workshops"],
        accentLabel: "SOLIS / 03",
        pattern: "waves",
        liveUrl: "https://example.com/solis-audio",
        repoUrl: "https://github.com/your-handle/solis-audio",
        caseStudy: {
          overview:
            "Mockup overview: Solis approached us to sharpen their flagship launch with a crisp industrial identity inspired by vintage drafting plates.",
          challenge:
            "Stand out in a crowded hardware category dominated by glossy renders without losing technical credibility with audio engineers.",
          approach:
            "Developed a strict monochrome-and-amber palette, custom technical spec sheets, and a responsive launch page highlighting frequency graphs.",
          outcomes: [
            { metric: "2.8k", label: "Launch-week preorders" },
            { metric: "48h", label: "First batch sell-out" },
            { metric: "14", label: "Press features" },
          ],
          deliverables: [
            "Logo, grid & color system",
            "Product launch microsite",
            "Technical spec sheet templates",
          ],
        },
      },
      {
        id: "meridian-tokens",
        title: "Meridian UI Kit",
        year: "2024",
        category: "Systems",
        role: "Design systems lead",
        client: "Open Source Mockup",
        duration: "Ongoing",
        summary:
          "Accessible React component library and multi-brand token pipeline documenting 40+ primitives with live interactive sandboxes.",
        tags: ["Design systems", "React", "Accessibility"],
        skills: ["Design systems", "React", "Writing", "CSS"],
        accentLabel: "MERIDIAN / 04",
        pattern: "blueprint",
        liveUrl: "https://example.com/meridian-ui",
        repoUrl: "https://github.com/your-handle/meridian-ui",
        caseStudy: {
          overview:
            "Mockup overview: Meridian standardizes spacing, typography, focus rings, and interactive states across four internal web apps.",
          challenge:
            "Prevent drift between design files and production CSS while keeping bundle weight lean and adoption effortless for engineers.",
          approach:
            "Built automated CSS custom-property tokens, WCAG-tested primitives, and clear usage docs with copy-pasteable examples.",
          outcomes: [
            { metric: "42", label: "Core primitives" },
            { metric: "60%", label: "Less UI duplication" },
            { metric: "1.1k", label: "Mockup GitHub stars" },
          ],
          deliverables: [
            "Multi-theme token pipeline",
            "React component package",
            "Interactive documentation site",
          ],
        },
      },
    ],
  },
  skills: {
    index: "04",
    label: "Skills",
    heading: "Skills",
    kicker: "Capabilities & Stack",
    lede: "Click any skill to jump directly to the matching mockup projects above.",
    groups: [
      {
        name: "Design",
        summary: "Shaping structure, visual voice, and interactive flows.",
        items: [
          { name: "Interface", level: 95, note: "Web & product UI" },
          { name: "Typography", level: 90, note: "Editorial hierarchy" },
          { name: "Prototyping", level: 88, note: "Interactive flows" },
          { name: "Design systems", level: 92, note: "Tokens & libraries" },
        ],
      },
      {
        name: "Build",
        summary: "Shipping crisp, fast, maintainable front-end code.",
        items: [
          { name: "React", level: 94, note: "Hooks & architecture" },
          { name: "JavaScript", level: 90, note: "ESNext & DOM" },
          { name: "CSS", level: 93, note: "Tailwind & layout" },
          { name: "Motion", level: 84, note: "GSAP & micro-interactions" },
        ],
      },
      {
        name: "Practice",
        summary: "Collaborating clearly from discovery through launch.",
        items: [
          { name: "Writing", level: 86, note: "Specs & case studies" },
          { name: "Workshops", level: 82, note: "Alignment & critiques" },
          { name: "Accessibility", level: 89, note: "Keyboard & WCAG" },
          { name: "Product strategy", level: 80, note: "Scoping & metrics" },
        ],
      },
    ],
    tools: [
      "Figma",
      "Vite",
      "Tailwind CSS",
      "GSAP",
      "Git & GitHub",
      "VS Code",
      "Storybook",
      "Linear",
    ],
  },
  certificates: {
    index: "05",
    label: "Certificates",
    heading: "Certificates",
    kicker: "Credentials & Learning",
    lede: "Mockup credentials with preview cards and verification link-ups. Replace IDs and URLs with your real certificates.",
    items: [
      {
        id: "cert-ux",
        title: "UX Design Professional Certificate",
        issuer: "Google / Coursera (Mockup)",
        year: "2026",
        credentialId: "CERT-UX-2026-0418",
        verifyUrl: "https://example.com/verify/ux-2026",
        summary:
          "Completed end-to-end UX research, wireframing, usability testing, and high-fidelity prototyping across three capstone projects.",
        skills: ["Interface", "Prototyping", "Accessibility"],
      },
      {
        id: "cert-frontend",
        title: "Advanced Front-End Engineering",
        issuer: "Frontend Masters (Mockup)",
        year: "2025",
        credentialId: "FM-AFE-2025-1192",
        verifyUrl: "https://example.com/verify/fe-2025",
        summary:
          "Deep dive into React rendering patterns, browser performance, responsive architecture, and animation choreography.",
        skills: ["React", "JavaScript", "CSS"],
      },
      {
        id: "cert-systems",
        title: "Scalable Design Systems Specialist",
        issuer: "Design Systems Collective (Mockup)",
        year: "2024",
        credentialId: "DSC-2024-0731",
        verifyUrl: "https://example.com/verify/ds-2024",
        summary:
          "Focused on multi-brand token architecture, component API ergonomics, governance workflows, and accessibility audits.",
        skills: ["Design systems", "Writing", "Workshops"],
      },
      {
        id: "cert-a11y",
        title: "Web Accessibility Foundations",
        issuer: "W3Cx / edX (Mockup)",
        year: "2024",
        credentialId: "W3C-A11Y-2024-5504",
        verifyUrl: "https://example.com/verify/a11y-2024",
        summary:
          "Practical mastery of semantic HTML, ARIA patterns, keyboard navigation, color contrast ratios, and screen-reader testing.",
        skills: ["Accessibility", "CSS", "Interface"],
      },
    ],
  },
  journey: {
    index: "06",
    label: "Journey",
    heading: "Journey",
    kicker: "Timeline & Milestones",
    lede: "A chronological arc of roles, launches, and turning points — linked directly to the projects and credentials they shaped.",
    items: [
      {
        year: "2026",
        period: "2025 — Present",
        title: "Independent Designer & Developer",
        org: "Your Studio (Mockup)",
        location: "Remote / Your City",
        tag: "Current",
        detail:
          "Partnering with early-stage teams to design product interfaces, establish component systems, and ship high-craft marketing sites.",
        highlights: [
          "Launched Atlas Workspace mockup & design system",
          "Mentoring junior designers on code-first prototyping",
        ],
        relatedProjectId: "atlas-workspace",
        relatedCertId: "cert-ux",
      },
      {
        year: "2025",
        period: "2024 — 2025",
        title: "Senior Front-End Designer",
        org: "Northline Digital (Mockup)",
        location: "Hybrid",
        tag: "Role",
        detail:
          "Led the web craft and motion direction across editorial launches, brand microsites, and client design systems.",
        highlights: [
          "Directed Kestrel Editorial & Solis Audio launches",
          "Cut average page weight by 38% across flagship builds",
        ],
        relatedProjectId: "kestrel-editorial",
        relatedCertId: "cert-frontend",
      },
      {
        year: "2024",
        period: "2023 — 2024",
        title: "UI Engineer & Systems Contributor",
        org: "Meridian Labs (Mockup)",
        location: "Remote",
        tag: "Milestone",
        detail:
          "Shipped the first public version of Meridian UI Kit, aligning design tokens and accessible React primitives across teams.",
        highlights: [
          "Published 40+ documented UI components",
          "Ran bi-weekly design/engineering critique workshops",
        ],
        relatedProjectId: "meridian-tokens",
        relatedCertId: "cert-systems",
      },
      {
        year: "2022",
        period: "2022 — 2023",
        title: "Started Building for the Web",
        org: "Self-directed & Freelance (Mockup)",
        location: "Your City",
        tag: "Origin",
        detail:
          "Built first personal sites, small-business landing pages, and typographic experiments while studying layout and JavaScript fundamentals.",
        highlights: [
          "First 5 live websites shipped end to end",
          "Discovered the overlap between editorial print and code",
        ],
        relatedProjectId: null,
        relatedCertId: "cert-a11y",
      },
    ],
  },
  contact: {
    index: "07",
    label: "Contact",
    heading: "Contact",
    kicker: "Start a Conversation",
    lede: "Tell me what you are making — freelance builds, product collaborations, or just saying hello. This mockup form validates and previews your message locally.",
    responseTime: "Typically replies within 24 hours",
    topics: [
      "Product / UI Project",
      "Front-End Build",
      "Design System",
      "Collaboration / Role",
      "Just saying hi",
    ],
  },
}

export default content
