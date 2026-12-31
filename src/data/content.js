/**
 * Single source of truth for all portfolio copy, links, and project slots.
 * Populated from Thineshkumar S's resume.
 * Double-check any URLs marked "// Verify link" (GitHub, LeetCode, and project repos).
 */
const content = {
  name: "Thineshkumar S",
  initials: "TS",
  role: "B.E. CSE Student & Full-Stack Developer",
  tagline: "Full-stack web apps, REST APIs, and AI/ML solutions.",
  location: "Tamil Nadu, India",
  timezone: "IST (UTC+05:30)",
  email: "thineshkumarsadhasivam@gmail.com",
  phone: "6382873502",
  phoneHref: "tel:+916382873502",
  availability: "Seeking Full Stack Internships",
  resumeUrl: "#contact", // Replace with "/resume.pdf" once you place your PDF in public/
  portrait: {
    src: "/portrait.svg",
    alt: "Stylized cut-out placeholder. Replace public/portrait.svg with a transparent PNG of yourself.",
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
      handle: "linkedin.com/in/thineshkumar-s",
      href: "https://www.linkedin.com/in/thineshkumar-s",
    },
    {
      label: "GitHub",
      handle: "github.com/Thineshkumar S",
      href: "https://github.com/ThineshkumarS", // Verify exact GitHub username
    },
    {
      label: "LeetCode",
      handle: "leetcode.com/Thineshkumar S",
      href: "https://leetcode.com/u/ThineshkumarS", // Verify exact LeetCode username
    },
  ],
  nav: [
    { id: "hero", label: "Hero" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "certificates", label: "Achievements" },
    { id: "journey", label: "Journey" },
    { id: "contact", label: "Contact" },
  ],
  hero: {
    index: "01",
    label: "Hero",
    word: "PORTFOLIO",
    kicker: "Career Objective",
    lede: "Third-year CSE student building full-stack apps with React.js, Node.js, Python, and SQL.",
    primaryCta: { label: "View Projects", href: "#projects" },
    secondaryCta: { label: "Get in Touch", href: "#contact" },
  },
  about: {
    index: "02",
    label: "About",
    heading: "About",
    kicker: "Career Objective & Education",
    headline: "Full-stack builder focused on practical web apps and AI/ML.",
    paragraphs: [
      "Third-year Computer Science Engineering student with hands-on experience developing full-stack applications using React.js, Node.js, Python and SQL. Experienced in building REST APIs, integrating databases and developing practical web-based solutions through academic and hackathon projects.",
      "Seeking a Full Stack Web Development Internship to apply technical skills, contribute to real-world projects and strengthen software development expertise.",
    ],
    stats: [
      { value: "8.42", label: "B.E. CSE CGPA (till now)" },
      { value: "93.83%", label: "Higher Secondary Score" },
      { value: "05", label: "Hackathon Achievements" },
      { value: "03+", label: "Shipped Projects (6 slots)" },
    ],
    education: [
      {
        degree: "B.E. Computer Science & Engineering",
        school: "Kongu Engineering College",
        period: "2024 – 2028",
        score: "CGPA: 8.42 (till now)",
      },
      {
        degree: "Higher Secondary Education",
        school: "GMHSS Seenapuram",
        period: "2022 – 2024",
        score: "93.83%",
      },
    ],
    interests: [
      "Data Structures",
      "Machine Learning",
      "Database Management Systems",
    ],
    leadership:
      "Executive Member of Gender Equality Club and Pasumaivanam Club (2026–2027).",
    links: [
      { label: "See Projects", href: "#projects" },
      { label: "View Achievements", href: "#certificates" },
      { label: "Contact Me", href: "#contact" },
    ],
  },
  projects: {
    index: "03",
    label: "Projects",
    heading: "Projects",
    kicker: "Built & Reserved · 6 Slots",
    lede: "Three featured projects from my resume alongside three reserved slots for upcoming builds. Replace any repo link or fill slots 04–06 directly in src/data/content.js.",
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
        accentLabel: "FAIR GRAIN / 01",
        pattern: "grid",
        liveUrl: "", // Verify link: paste your Fair-Grain demo or site URL
        repoUrl: "https://github.com/ThineshkumarS/Fair-Grain", // Verify link from resume PDF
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
        accentLabel: "AGROGUIDE / 02",
        pattern: "waves",
        liveUrl: "", // Verify link: paste your Agro-Guide demo URL
        repoUrl: "https://github.com/ThineshkumarS/Agro-Guide", // Verify link from resume PDF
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
        accentLabel: "STANDARDINSIGHT / 03",
        pattern: "blueprint",
        liveUrl: "", // Verify link: paste your Standard-Insight demo URL
        repoUrl: "https://github.com/ThineshkumarS/Standard-Insight", // Verify link from resume PDF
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
      // Reserved slots (04–06) to leave space for 6 total projects
      {
        id: "slot-04",
        isPlaceholder: true,
        slotNumber: "04",
        title: "Project Slot 04",
        year: "TBD",
        category: "Full-Stack",
        summary:
          "Reserved space for your next full-stack web application or hackathon project.",
        tags: ["React.js", "Node.js", "SQL"],
      },
      {
        id: "slot-05",
        isPlaceholder: true,
        slotNumber: "05",
        title: "Project Slot 05",
        year: "TBD",
        category: "AI/ML",
        summary:
          "Reserved space for an upcoming machine learning, deep learning, or CNN project.",
        tags: ["Python", "AI/ML", "Data"],
      },
      {
        id: "slot-06",
        isPlaceholder: true,
        slotNumber: "06",
        title: "Project Slot 06",
        year: "TBD",
        category: "Mobile & IoT",
        summary:
          "Reserved space for a future Flutter, IoT, or open-source project.",
        tags: ["Flutter", "REST APIs", "GitHub"],
      },
    ],
  },
  skills: {
    index: "04",
    label: "Skills",
    heading: "Skills",
    kicker: "Technical Skills & Interests",
    lede: "Skills directly from my resume. Click any highlighted skill to filter matching projects above.",
    groups: [
      {
        name: "Languages & Concepts",
        summary: "Core programming foundations and computer science fundamentals.",
        items: [
          { name: "C++", note: "Language" },
          { name: "JavaScript", note: "Language" },
          { name: "Python", note: "Language" },
          { name: "Data Structures", note: "Core concept · Area of interest" },
          { name: "DBMS", note: "Core concept · Area of interest" },
          { name: "REST APIs", note: "Backend concept" },
          { name: "SDLC", note: "Software lifecycle" },
        ],
      },
      {
        name: "Frameworks & Storage",
        summary: "Full-stack web, mobile frameworks, and relational/NoSQL databases.",
        items: [
          { name: "React.js", note: "Frontend framework" },
          { name: "Node.js", note: "Backend runtime" },
          { name: "Flutter", note: "Cross-platform framework" },
          { name: "MySQL", note: "Relational database" },
          { name: "PostgreSQL", note: "Relational database" },
          { name: "MongoDB", note: "NoSQL database" },
        ],
      },
      {
        name: "AI / ML",
        summary: "Model building, data pipelines, and applied machine learning.",
        items: [
          { name: "Machine Learning", note: "Area of interest" },
          { name: "Deep Learning", note: "Neural architectures" },
          { name: "Data Preprocessing", note: "Cleaning & preparation" },
          { name: "Feature Engineering", note: "Feature selection & transforms" },
          { name: "Model Training & Evaluation", note: "Metrics & validation" },
          { name: "CNN", note: "Convolutional networks" },
        ],
      },
    ],
    tools: ["Git", "GitHub", "VS Code", "Postman", "FastAPI", "Flask", "FAISS", "Stripe"],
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
    label: "Achievements",
    heading: "Achievements",
    kicker: "Hackathons & Recognitions",
    lede: "Awards and competitive milestones from national and campus hackathons. Click any entry to open its award card.",
    items: [
      {
        id: "ach-uran26",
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
    heading: "Journey",
    kicker: "Education, Leadership & Milestones",
    lede: "My path across academics, hackathons, leadership roles, and shipped builds — linked to related projects and awards.",
    items: [
      {
        year: "2026",
        period: "Sep 2026",
        title: "MOE for Advanced AI Tools · Uran 26",
        org: "Uran 26",
        location: "Hackathon Award",
        tag: "Award",
        detail:
          "Recognized with MOE for Advanced AI Tools and a prize of Rs. 2,000.",
        highlights: [
          "Prize: Rs. 2,000",
          "Built AI/ML and vector-search features in StandardInsight",
        ],
        relatedProjectId: "standard-insight",
        relatedCertId: "ach-uran26",
      },
      {
        year: "2026",
        period: "2026 – 2027",
        title: "Executive Member — Club Leadership",
        org: "Gender Equality Club & Pasumaivanam Club",
        location: "Kongu Engineering College",
        tag: "Leadership",
        detail:
          "Serving as an Executive Member across both the Gender Equality Club and Pasumaivanam Club.",
        highlights: [
          "Leading student initiatives and campus coordination",
          "Strengthening teamwork, communication, and leadership skills",
        ],
        relatedProjectId: null,
        relatedCertId: null,
      },
      {
        year: "2026",
        period: "Mar – Apr 2026",
        title: "Top 50 at Fix Forward & 4th Prize at Agrihnova",
        org: "Hyrup & Agrihnova",
        location: "National Competitions",
        tag: "Milestone",
        detail:
          "Placed in the Top 50 among 2500+ teams at Fix Forward by Hyrup (Mar 2026) and earned 4th Prize at Agrihnova (Apr 2026).",
        highlights: [
          "Fix Forward by Hyrup: Top 50 out of 2500+ teams",
          "Agrihnova: 4th Prize (Apr 2026)",
        ],
        relatedProjectId: "agro-guide",
        relatedCertId: "ach-fixforward",
      },
      {
        year: "2025",
        period: "Dec 2025",
        title: "2nd Prize · National AgriTech Hackathon",
        org: "Fair Grain",
        location: "National Hackathon",
        tag: "Award",
        detail:
          "Won 2nd Prize (Rs. 5,000) for developing Fair Grain, connecting millet farmers directly with consumers via Flutter and Stripe.",
        highlights: [
          "Prize: Rs. 5,000",
          "Reduced intermediaries with direct farmer-to-consumer checkout",
        ],
        relatedProjectId: "fair-grain",
        relatedCertId: "ach-agritech",
      },
      {
        year: "2024",
        period: "2024 – 2028",
        title: "B.E. Computer Science & Engineering",
        org: "Kongu Engineering College",
        location: "CGPA: 8.42 (till now)",
        tag: "Education",
        detail:
          "Pursuing a Bachelor of Engineering in CSE with focus areas in Data Structures, Machine Learning, and Database Management Systems. Also secured 1st Prize (Rs. 3,000) at KEC Mini Hackathon (Jun 2024).",
        highlights: [
          "CGPA: 8.42 (till now)",
          "KEC Mini Hackathon 1st Prize · Rs. 3,000 (Jun 2024)",
        ],
        relatedProjectId: null,
        relatedCertId: "ach-kec-mini",
      },
      {
        year: "2022",
        period: "2022 – 2024",
        title: "Higher Secondary Education",
        org: "GMHSS Seenapuram",
        location: "93.83%",
        tag: "Education",
        detail:
          "Completed Higher Secondary Education with 93.83% before starting Computer Science Engineering.",
        highlights: ["Secured 93.83% aggregate"],
        relatedProjectId: null,
        relatedCertId: null,
      },
    ],
  },
  contact: {
    index: "07",
    label: "Contact",
    heading: "Contact",
    kicker: "Open for Internships & Collaboration",
    lede: "Looking for Full Stack Web Development Internships, hackathon collaborations, and opportunities to build real-world software.",
    responseTime: "Available via email, phone, and LinkedIn",
    topics: [
      "Full-Stack Internship",
      "Project Collaboration",
      "Hackathon Team",
      "AI/ML Project",
      "Just saying hi",
    ],
  },
}

export default content
