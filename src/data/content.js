/**
 * Single source of truth for all portfolio copy, assets, and links.
 * Place your real files at public/portrait.png and public/resume.pdf.
 */
const content = {
  name: "Thineshkumar S",
  initials: "TS",
  role: "Full Stack Developer",
  tagline: "Full-stack web apps, REST APIs, and AI/ML solutions.",
  location: "Tamil Nadu, India",
  timezone: "IST (UTC+05:30)",
  email: "thineshkumarsadhasivam@gmail.com",
  phone: "6382873502",
  phoneHref: "tel:+916382873502",
  availability: "Available for Internships",
  resumeUrl: "/resume.pdf",
  portrait: {
    src: "/portrait.png",
    alt: "Portrait of Thineshkumar S",
  },
  socials: [
    {
      label: "Email",
      handle: "thineshkumarsadhasivam@gmail.com",
      href: "mailto:thineshkumarsadhasivam@gmail.com",
    },
    {
      label: "Phone",
      handle: "+91 6382873502",
      href: "tel:+916382873502",
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/thineshkumar-s-1226b6326",
      href: "https://www.linkedin.com/in/thineshkumar-s-1226b6326/",
    },
    {
      label: "GitHub",
      handle: "github.com/ThineshkumarSadhasivam",
      href: "https://github.com/ThineshkumarSadhasivam",
    },
    {
      label: "LeetCode",
      handle: "leetcode.com/u/thineshkumars",
      href: "https://leetcode.com/u/thineshkumars/",
    },
  ],
  nav: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "certificates", label: "Certificates" },
    { id: "journey", label: "Journey" },
    { id: "contact", label: "Contact" },
  ],
  hero: {
    index: "01",
    label: "Home",
    word: "PORTFOLIO",
    greeting: "Hello, I'm",
    line: "Full-stack web apps, REST APIs, and AI/ML solutions.",
    stats: [
      { value: "8.42", label: "B.E. CSE CGPA" },
      { value: "93.83%", label: "Higher Secondary" },
      { value: "05", label: "Hackathon Awards" },
    ],
  },
  about: {
    index: "02",
    label: "About",
    headingLine1: "Background &",
    headingLine2: "approach.",
    photo: {
      src: "/about-photo.jpg",
      alt: "Thineshkumar S",
    },
    details: [
      { label: "Name", value: "Thineshkumar S" },
      { label: "College", value: "Kongu Engineering College" },
      { label: "Degree", value: "B.E. CSE (2024–2028) · CGPA 8.42" },
      { label: "Higher Sec.", value: "GMHSS Seenapuram · 93.83%" },
      { label: "Location", value: "Tamil Nadu, India" },
      { label: "Clubs", value: "Gender Equality & Pasumaivanam (2026–27)" },
    ],
    highlightedParagraph: [
      { text: "Third-year " },
      { text: "Computer Science Engineering student", accent: true },
      { text: " building " },
      { text: "full-stack applications", accent: true },
      { text: " with React.js, Node.js, Python, and SQL. Experienced in " },
      { text: "REST APIs", accent: true },
      { text: ", database integration, and practical solutions shipped through " },
      { text: "academic and hackathon projects", accent: true },
      { text: ". Currently seeking a " },
      { text: "Internship", accent: true },
      { text: " to contribute to real-world products and sharpen my engineering craft." },
    ],
    secondaryLine:
      "My core areas of interest span Data Structures, Machine Learning, and Database Management Systems — backed by leadership as an Executive Member of the Gender Equality Club and Pasumaivanam Club (2026–2027).",
    interests: [
      "Data Structures",
      "Machine Learning",
      "Database Management Systems",
    ],
    links: [
      { label: "Download Resume", href: "/resume.pdf", external: true },
      { label: "View Projects", href: "#projects" },
      { label: "Get in Touch", href: "#contact" },
    ],
  },
  projects: {
    index: "03",
    label: "Projects",
    headingLine1: "Things",
    headingLine2: "I've built.",
    lede: "Selected full-stack, AI/ML, and hackathon builds from concept to working code.",
    categories: ["All", "Full-Stack", "AI/ML", "Mobile & IoT"],
    items: [
      {
        id: "fair-grain",
        title: "Fair Grain",
        year: "2025",
        category: "Mobile & IoT",
        role: "Marketplace Developer",
        client: "National AgriTech Hackathon · 2nd Prize",
        duration: "Hackathon Build (Dec 2025)",
        summary:
          "Digital marketplace platform connecting millet farmers directly with consumers, reducing intermediaries with direct farmer-to-consumer transactions.",
        tags: ["Flutter", "Stripe", "Marketplace"],
        skills: ["Flutter", "JavaScript", "REST APIs", "SDLC"],
        accentLabel: "FAIR GRAIN",
        pattern: "grid",
        image: "/projects/fair-grain.png",
        highlight: { value: "2nd Prize", label: "National AgriTech · Rs. 5,000" },
        liveUrl: "",
        repoUrl: "",
        projectUrl: "https://rb.gy/c03jsu",
        caseStudy: {
          overview:
            "Developed a digital marketplace platform that connects millet farmers directly with consumers so farmers can sell produce without middlemen.",
          challenge:
            "Millet farmers often lose margin to intermediaries, while consumers lack transparent, direct purchasing access through a simple digital workflow.",
          approach:
            "Built the platform with Flutter and integrated Stripe payments to enable direct farmer-to-consumer transactions through a web-friendly marketplace flow.",
          outcomes: [
            { metric: "2nd", label: "National AgriTech Prize" },
            { metric: "₹5,000", label: "Cash Prize Awarded" },
            { metric: "Dec 25", label: "Hackathon Milestone" },
          ],
          deliverables: [
            "Direct farmer-to-consumer marketplace",
            "Stripe payment integration",
            "Reduced-intermediary transaction workflow",
          ],
        },
      },
      {
        id: "agro-guide",
        title: "AgroGuide",
        year: "2025",
        category: "AI/ML",
        role: "ML & IoT Developer",
        client: "Smart Agriculture Project",
        duration: "Academic / Hackathon Build",
        summary:
          "Machine learning crop recommendation system integrated with IoT sensors for real-time soil and environmental monitoring and crop rotation suggestions.",
        tags: ["Flutter", "Flask", "IoT Sensors", "ML"],
        skills: [
          "Flutter",
          "Python",
          "Machine Learning",
          "Feature Engineering",
          "REST APIs",
        ],
        accentLabel: "AGROGUIDE",
        pattern: "waves",
        image: "/projects/agro-guide.png",
        highlight: { value: "Live IoT", label: "Soil sensors & ML crop rotation" },
        liveUrl: "",
        repoUrl: "",
        projectUrl: "https://tinyurl.com/vvjcv639",
        caseStudy: {
          overview:
            "Developed a machine learning-based crop recommendation model powered by soil and environmental parameters, paired with a Flask backend and Flutter app.",
          challenge:
            "Making crop selection and rotation decisions from static averages misses live shifts in soil and environmental conditions.",
          approach:
            "Integrated IoT sensors for real-time soil and environmental monitoring, exposed ML predictions via Flask APIs, and surfaced crop rotation suggestions to users in Flutter.",
          outcomes: [
            { metric: "Live", label: "IoT Sensor Monitoring" },
            { metric: "ML", label: "Crop Recommendation Model" },
            { metric: "3-Tier", label: "Flutter + Flask + Sensors" },
          ],
          deliverables: [
            "ML crop recommendation model",
            "Flask API backend service",
            "Real-time IoT monitoring & crop rotation tips",
          ],
        },
      },
      {
        id: "standard-insight",
        title: "StandardInsight",
        year: "2026",
        category: "Full-Stack",
        role: "Backend & AI/ML Contributor",
        client: "Standards & Compliance Platform",
        duration: "2026 Build",
        summary:
          "FastAPI and React platform with FAISS vector storage and AI/ML-oriented recommendations for discovering standards and compliance information.",
        tags: ["FastAPI", "React.js", "FAISS", "AI/ML"],
        skills: [
          "Python",
          "React.js",
          "Machine Learning",
          "Deep Learning",
          "REST APIs",
          "DBMS",
        ],
        accentLabel: "STANDARDINSIGHT",
        pattern: "blueprint",
        image: "/projects/standard-insight.png",
        highlight: { value: "FAISS", label: "FastAPI vector search & AI/ML" },
        liveUrl: "",
        repoUrl: "https://github.com/ThineshkumarSadhasivam/BIS-Standard",
        caseStudy: {
          overview:
            "Developed backend services using FastAPI and contributed to the data and vector-store components for standards and compliance-related information.",
          challenge:
            "Navigating dense standards and compliance documentation manually makes it hard to discover related requirements and guidelines quickly.",
          approach:
            "Built FastAPI services, worked with FAISS-based vector storage for retrieval, and contributed AI/ML-oriented recommendation and relationship exploration features.",
          outcomes: [
            { metric: "FAISS", label: "Vector-Store Retrieval" },
            { metric: "FastAPI", label: "Backend Services" },
            { metric: "React", label: "Web Interface" },
          ],
          deliverables: [
            "FastAPI backend services",
            "Data & FAISS vector-store components",
            "AI/ML recommendation & relationship exploration",
          ],
        },
      },
    ],
  },
  skills: {
    index: "04",
    label: "Skills",
    headingLine1: "The",
    headingLine2: "toolkit.",
    lede: "Languages, frameworks, databases, and AI/ML tools from my academic and hackathon work.",
    groups: [
      {
        name: "Languages",
        summary: "Core languages for problem-solving, web, and ML.",
        items: ["C++", "JavaScript", "Python"],
      },
      {
        name: "Frontend & Mobile",
        summary: "Responsive web interfaces and cross-platform apps.",
        items: ["React.js", "Flutter"],
      },
      {
        name: "Backend & APIs",
        summary: "Server-side services, REST APIs, and ML endpoints.",
        items: ["Node.js", "FastAPI", "Flask", "REST APIs"],
      },
      {
        name: "Databases & Search",
        summary: "Relational, document, and vector-store data layers.",
        items: ["MySQL", "PostgreSQL", "MongoDB", "FAISS"],
      },
      {
        name: "AI / ML",
        summary: "End-to-end modeling from preprocessing to evaluation.",
        items: [
          "Machine Learning",
          "Deep Learning",
          "Data Preprocessing",
          "Feature Engineering",
          "Model Training & Evaluation",
          "CNN",
        ],
      },
      {
        name: "Tools & Core CS",
        summary: "Daily engineering workflow and foundational concepts.",
        items: [
          "Git",
          "GitHub",
          "VS Code",
          "Postman",
          "Data Structures",
          "DBMS",
          "SDLC",
        ],
      },
    ],
    softSkills: [
      {
        title: "Leadership",
        detail:
          "Executive Member of Gender Equality Club and Pasumaivanam Club (2026–2027).",
      },
    ],
  },
  certificates: {
    index: "05",
    label: "Certificates",
    headingLine1: "My",
    headingLine2: "certificates.",
    lede: "Hackathon awards and recognitions from my resume. Select any card to view it full size.",
    items: [
      {
        id: "ach-uran26",
        image: "/certificates/uran-26.png",
        title: "Uran 26 — MOE for Advanced AI Tools",
        issuer: "Uran 26",
        year: "2026",
        date: "Sep 2026",
        badge: "Prize: Rs. 2,000",
        summary:
          "Secured Merit of Excellence (MOE) for Advanced AI Tools at Uran 26, earning a cash prize of Rs. 2,000.",
        skills: ["Machine Learning", "Deep Learning", "Python"],
        relatedProjectId: "standard-insight",
      },
      {
        id: "ach-agrihnova",
        image: "/certificates/agrihnova.png",
        title: "Agrihnova — 4th Prize",
        issuer: "Agrihnova",
        year: "2026",
        date: "Apr 2026",
        badge: "4th Prize",
        summary:
          "Secured 4th Prize at Agrihnova for technology-driven problem solving in agriculture.",
        skills: ["Flutter", "Machine Learning", "REST APIs"],
        relatedProjectId: "agro-guide",
      },
      {
        id: "ach-fixforward",
        image: "/certificates/fix-forward.png",
        title: "Fix Forward by Hyrup — Top 50 Finalist",
        issuer: "Hyrup",
        year: "2026",
        date: "Mar 2026",
        badge: "Top 50 / 2500+ teams",
        summary:
          "Competed against 2500+ teams nationwide and succeeded in reaching the Top 50 at Fix Forward by Hyrup.",
        skills: ["React.js", "REST APIs", "SDLC"],
        relatedProjectId: "standard-insight",
      },
      {
        id: "ach-agritech",
        image: "/certificates/national-agritech.png",
        title: "National AgriTech Hackathon — 2nd Prize",
        issuer: "National AgriTech Hackathon",
        year: "2025",
        date: "Dec 2025",
        badge: "Prize: Rs. 5,000",
        summary:
          "Awarded 2nd Prize (Rs. 5,000) for developing ‘Fair Grain’, a digital marketplace connecting millet farmers directly with consumers.",
        skills: ["Flutter", "JavaScript", "REST APIs"],
        relatedProjectId: "fair-grain",
      },
      {
        id: "ach-kec-mini",
        image: "/certificates/kec-mini.png",
        title: "KEC Mini Hackathon — 1st Prize",
        issuer: "Kongu Engineering College",
        year: "2024",
        date: "Jun 2024",
        badge: "Prize: Rs. 3,000",
        summary:
          "Secured 1st Prize at the KEC Mini Hackathon, winning a cash prize of Rs. 3,000.",
        skills: ["C++", "JavaScript", "Data Structures"],
        relatedProjectId: null,
      },
    ],
  },
  journey: {
    index: "06",
    label: "Journey",
    headingLine1: "My",
    headingLine2: "journey.",
    lede: "Every year from 2022 to now — academics, hackathon wins, leadership, and shipped builds.",
    items: [
      {
        year: "2022",
        period: "2022 – 2024",
        title: "Higher Secondary Education",
        org: "GMHSS Seenapuram",
        location: "93.83%",
        tag: "Education",
        detail:
          "Completed Higher Secondary Education with 93.83% aggregate, building the analytical base for Computer Science Engineering.",
        highlights: ["Secured 93.83% overall score"],
        relatedProjectId: null,
        relatedCertId: null,
      },
      {
        year: "2024",
        period: "2024 – 2028",
        title: "B.E. CSE & First Hackathon Win",
        org: "Kongu Engineering College",
        location: "CGPA: 8.42 (till now)",
        tag: "Education & Award",
        detail:
          "Started Computer Science Engineering at Kongu Engineering College and won 1st Prize (Rs. 3,000) at the KEC Mini Hackathon in Jun 2024.",
        highlights: [
          "CGPA: 8.42 (till now)",
          "KEC Mini Hackathon 1st Prize · Rs. 3,000 (Jun 2024)",
        ],
        relatedProjectId: null,
        relatedCertId: "ach-kec-mini",
      },
      {
        year: "2025",
        period: "Dec 2025",
        title: "National AgriTech Hackathon — 2nd Prize",
        org: "Fair Grain",
        location: "National Hackathon",
        tag: "Award & Build",
        detail:
          "Awarded 2nd Prize (Rs. 5,000) for developing Fair Grain, a marketplace connecting millet farmers directly with consumers using Flutter and Stripe.",
        highlights: [
          "Prize: Rs. 5,000",
          "Built AgroGuide with Flask, IoT sensors, and ML crop recommendations",
        ],
        relatedProjectId: "fair-grain",
        relatedCertId: "ach-agritech",
      },
      {
        year: "2026",
        period: "Mar – Sep 2026",
        title: "National Finalist, AI Awards & Club Leadership",
        org: "Hyrup · Agrihnova · Uran 26 · KEC Clubs",
        location: "2026 – 2027",
        tag: "Current",
        detail:
          "Reached Top 50 among 2500+ teams at Fix Forward by Hyrup (Mar 2026), earned 4th Prize at Agrihnova (Apr 2026), won MOE for Advanced AI Tools at Uran 26 (Sep 2026, Rs. 2,000), built StandardInsight, and serve as Executive Member of the Gender Equality Club and Pasumaivanam Club.",
        highlights: [
          "Uran 26 MOE · Rs. 2,000 (Sep 2026)",
          "Fix Forward Top 50 / 2500+ & Agrihnova 4th Prize",
          "Executive Member: Gender Equality & Pasumaivanam Club",
        ],
        relatedProjectId: "standard-insight",
        relatedCertId: "ach-uran26",
      },
    ],
  },
  contact: {
    index: "07",
    label: "Contact",
    headingLine1: "Let's build",
    headingLine2: "something.",
    lede: "Open for internships, hackathon teams, and practical software collaborations.",
    responseTime: "Available via email, phone, and LinkedIn",
    web3FormsKey: "", // Or set VITE_WEB3FORMS_KEY in .env.local
    formEndpoint: "", // Or set VITE_FORMSPREE_ENDPOINT in .env.local
    topics: [
      "Internship",
      "Project Collaboration",
      "Hackathon Team",
      "AI/ML Project",
      "Just saying hi",
    ],
  },
}

export default content
