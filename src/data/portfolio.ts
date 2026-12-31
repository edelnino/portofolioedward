export interface ProjectImage {
  src: string;
  label: string;
  bg?: string;
}

export interface ProjectRepoLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  badge: string;
  description: string;
  highlights: string[];
  stack: string[];
  imageUrl?: string;
  images?: ProjectImage[];
  demoUrl?: string;
  videoUrl?: string;
  githubUrl: string;
  githubRepos?: ProjectRepoLink[];
  featured?: boolean;
  status: "Completed" | "Active" | "Prototype";
  year: string;
}

export interface SkillCategory {
  name: string;
  slot: string;
  items: { name: string; tag: string; iconKey: string }[];
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  description: string;
  type: "Education" | "Experience" | "Milestone";
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: string;
  credentialId?: string;
  summary?: string;
  imageUrl?: string;
  pdfUrl?: string;
  verifyUrl?: string;
}

export const portfolioData = {
  profile: {
    fullName: "Edward Daniel",
    displayName: "Edward Daniel",
    callsign: "EDWARD // DEV",
    title: "Computer Science Student @ BINUS University",
    role: "Full-Stack Web & Mobile Developer",
    guild: "BINUS University",
    major: "Computer Science",
    gpa: "3.04 / 4.00",
    classType: "Full-Stack & Mobile Dev",
    level: "LVL.21",
    status: "OPEN TO TECH INTERNSHIPS (FULL-STACK & MOBILE — 2026)",
    location: "Jakarta & Bandung, Indonesia",
    phone: "+62 895-3731-73736",
    tagline:
      "Computer Science undergraduate & former Freshman Leader (FL) & Freshman Partner (FP) at BINUS University crafting full-stack web applications, interactive Three.js portals, and native Android mobile apps.",
    about:
      "I am a Computer Science student at BINUS University (GPA: 3.04/4.00) and former Freshman Leader (FL) & Freshman Partner (FP) for the First Year Program, focused on Full-Stack Web Development and Mobile Engineering. I build applications end to end from React, Next.js, TypeScript, Three.js, Tailwind CSS, and Kotlin (Jetpack Compose) interfaces to Laravel (PHP), Golang, Express.js, Supabase (RLS & Realtime), and MySQL/PostgreSQL databases. Currently seeking 2026 internship opportunities in Full-Stack Web and Mobile Application Development.",
    traits: [
      { label: "FOCUS", val: "Full-Stack & Mobile" },
      { label: "GUILD", val: "BINUS University" },
      { label: "LEADERSHIP", val: "FL & FP (FYP)" },
      { label: "STATUS", val: "Open to Internships" },
    ],
    socials: {
      github: "https://github.com/edelnino",
      githubRepos: "https://github.com/edelnino?tab=repositories",
      linkedin: "https://www.linkedin.com/in/edwarddaniel1210",
      email: "edward015@binus.ac.id",
    },
    resumeUrl: "/ATS_CV_Edward_Daniel.pdf",
    photo: "/profile.jpg",
  },

  resume: {
    fileName: "ATS_CV_Edward_Daniel.pdf",
    fileUrl: "/ATS_CV_Edward_Daniel.pdf",
    title: "Curriculum Vitae",
    subtitle: "Full-Stack Web & Mobile Developer Internships",
    lastUpdated: "2026",
    status: "Available for Download",
    format: "PDF (ATS-Optimized A4)",
    note: "ATS-ready CV formatted for Full-Stack Web and Mobile Developer internship applications.",
  },

  projects: [
    {
      id: "rolleum-web",
      title: "Rolleum — D&D Knowledge Hub & 3D Web Portal",
      category: "Full-Stack / Web & 3D",
      badge: "REACT 19 + THREE.JS",
      description:
        "Bilingual (EN/ID) D&D 5e (2024) Knowledge Hub and official web gateway for the Rolleum Campaign Companion. Built with React 19, TypeScript, Three.js (React Three Fiber 3D D20 Relic), Motion, and Tailwind CSS v4 across 7 interactive guide pages with dual Warm Obsidian & Illuminated Vellum themes.",
      highlights: [
        "Engineered an interactive 3D D20 Relic centerpiece (HeroD20Scene) using Three.js, @react-three/fiber, and @react-three/drei with smooth orbital lighting and responsive fallbacks",
        "Architected a full 7-route bilingual (English & Indonesian) knowledge portal covering Learn D&D, Character Guide, Game Mechanics, Player Guide, Dungeon Master, and Companion Showcase",
        "Implemented a dual design-token theme system (Warm Obsidian dark mode & Illuminated Vellum light mode), accessible skip-links, custom bevel buttons, and Motion route transitions",
      ],
      stack: [
        "React 19",
        "TypeScript",
        "Three.js",
        "React Three Fiber",
        "Tailwind CSS v4",
        "Motion",
        "Vite",
      ],
      images: [
        {
          src: "/projects/rolleum-home.jpg",
          label: "Knowledge Hub Portal",
          bg: "#12100e",
        },
        {
          src: "/projects/rolleum-sanctuary.png",
          label: "Obsidian Sanctuary Chrome",
          bg: "#12100e",
        },
        {
          src: "/projects/rolleum-companion.png",
          label: "Companion Feature Showcase",
          bg: "#12100e",
        },
      ],
      demoUrl: "https://website-rolleum.vercel.app",
      githubUrl: "https://github.com/edelnino/Website_Rolleum",
      featured: true,
      status: "Active",
      year: "2026",
    },
    {
      id: "dnd-companion",
      title: "D&D Campaign Companion (Android)",
      category: "Full-Stack / Mobile (Android)",
      badge: "NATIVE ANDROID",
      description:
        "Native Android companion app for in-person D&D 5e (2024) sessions, pairing phone player sheets with a two-pane tablet DM War Table. Syncs live battle initiative, HP, scenes, and treasury approvals over Supabase Realtime alongside V4 layered 2D sprites and offline Three.js 3D dice.",
      highlights: [
        "Collaborated on a Kotlin, Jetpack Compose, and Material 3 app (adaptive phone & tablet 2-pane) backed by MVVM (StateFlow) and bundled D&D 5e (2024) SRD 5.2.1 rules data",
        "Paired with the Rolleum ecosystem, integrating a layered 2D sprite compositor (V4 Hybrid) and offline Three.js WebView scenes for 3D gear, spells, merchant bazaar, and d4–d100 dice",
        "Backed by a 13-table Supabase PostgreSQL architecture with strict RLS boundaries (DM-blocked private notes, projected monster visibility), SECURITY DEFINER RPCs, and Realtime combat/scene sync",
      ],
      stack: [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "Supabase",
        "PostgreSQL",
        "Three.js",
        "MVVM",
      ],
      images: [
        {
          src: "/projects/dnd-overview.jpg",
          label: "Guild Hall & Showcase",
          bg: "#f5e6cc",
        },
        {
          src: "/projects/dnd-flow.jpg",
          label: "Build, Sync & Battle",
          bg: "#f5e6cc",
        },
        {
          src: "/projects/dnd-tablet.jpg",
          label: "Tablet DM War Table",
          bg: "#f5e6cc",
        },
      ],
      githubUrl: "https://github.com/Arthursakaa/DnD-Companion",
      featured: true,
      status: "Active",
      year: "2026",
    },
    {
      id: "sinar-abadi",
      title: "Sinar Abadi — Smart Building Material & AI Logistics",
      category: "Full-Stack / Web & Mobile + AI",
      badge: "BOSS QUEST",
      description:
        "End-to-end web and mobile e-commerce platform solving heavy construction material logistics. Features catalog filtering, multi-courier heavy freight calculation (JNE Trucking, SiCepat, J&T), automated 11% VAT computation, and AI-assisted material recommendations.",
      highlights: [
        "Architected an end-to-end building material e-commerce flow across web and mobile repositories with structured category browsing, cart management, and checkout verification",
        "Integrated multi-courier shipping logic (JNE Trucking, SiCepat, J&T) tailored for heavy construction loads (cement, steel rebar) alongside automated 11% VAT tax calculation",
        "Engineered an AI-assisted recommendation flow to help customers estimate material quantities and select compatible construction supplies",
      ],
      stack: [
        "React",
        "JavaScript",
        "Laravel",
        "RESTful API",
        "MySQL",
        "Mobile App",
        "AI Recommendation",
      ],
      images: [
        {
          src: "/projects/sinar-abadi-home.jpg",
          label: "Catalog & Categories",
          bg: "#f8fafc",
        },
        {
          src: "/projects/sinar-abadi-cart.png",
          label: "Shopping Cart",
          bg: "#f8fafc",
        },
        {
          src: "/projects/sinar-abadi-checkout.png",
          label: "Multi-Courier Checkout",
          bg: "#f8fafc",
        },
      ],
      githubUrl: "https://github.com/Calvin3C/web--sinar-abadi",
      githubRepos: [
        { label: "Web Repo", url: "https://github.com/Calvin3C/web--sinar-abadi" },
        { label: "Mobile Repo", url: "https://github.com/Calvin3C/mobile-sinar-abadi-PPT" },
      ],
      featured: true,
      status: "Completed",
      year: "2026",
    },
    {
      id: "debouquets",
      title: "DeBouquets — Florist E-Commerce & Finance Dashboard",
      category: "Full-Stack / Web Commerce",
      badge: "COMMERCE",
      description:
        "Collaborative floral boutique e-commerce platform built with Laravel 12, PHP, Blade, Tailwind CSS, and MySQL. Features Customer, Admin, and Owner dashboards, payment proof validation, automated SME revenue recap (IDR 2,220,000+ verified transactions), and real-time order updates.",
      highlights: [
        "Co-built on Laravel 12, Blade, Tailwind CSS, Vite, and MySQL with a relational schema covering products, carts, custom orders, wishlists, and reviews",
        "Engineered an Owner & Admin operational finance dashboard recording over IDR 2,220,000+ in verified order revenue, eliminating manual bookkeeping errors",
        "Implemented payment proof verification workflows, automatic stock restocking on cancellation, and real-time order tracking notifications",
      ],
      stack: ["Laravel 12", "PHP", "Blade", "MySQL", "Tailwind CSS", "Vite", "WebSockets"],
      images: [
        {
          src: "/projects/debouquets-hero.jpg",
          label: "Florist Storefront",
          bg: "#fffdf9",
        },
        {
          src: "/projects/debouquets-cart.png",
          label: "Cart & Checkout",
          bg: "#f3efe4",
        },
        {
          src: "/projects/debouquets-admin.png",
          label: "Admin Financial Recap",
          bg: "#f3efe4",
        },
      ],
      githubUrl: "https://github.com/Arthursakaa/Web_Debouquets",
      githubRepos: [
        { label: "Main Repo", url: "https://github.com/Arthursakaa/Web_Debouquets" },
        { label: "DB Repo", url: "https://github.com/edelnino/debouqets_DB" },
      ],
      status: "Completed",
      year: "2026",
    },
    {
      id: "canopy-membrane",
      title: "CanopyMembrane — Architectural B2B Corporate Platform",
      category: "Web / Frontend & B2B",
      badge: "B2B CORPORATE",
      description:
        "Modern architectural corporate profile website for tensile membrane canopy fabrication and installation. Built to elevate brand credibility, showcase structural project galleries, and drive B2B quotation inquiries via responsive layout and Supabase integration.",
      highlights: [
        "Designed and developed a fast, responsive B2B corporate platform showcasing architectural membrane canopy engineering and completed structural installations",
        "Integrated Supabase-backed inquiry and showcase data with high-resolution project galleries optimized for desktop and mobile viewing",
        "Structured conversion-focused call-to-action funnels enabling prospective B2B clients to request custom structural quotations directly",
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "Supabase", "Responsive UI", "Vercel"],
      images: [
        {
          src: "/projects/canopy-hero.png",
          label: "Corporate Hero",
          bg: "#0f172a",
        },
        {
          src: "/projects/canopy-gallery.png",
          label: "Installation Showcase",
          bg: "#f8fafc",
        },
        {
          src: "/projects/canopy-projects.png",
          label: "Project Portfolio",
          bg: "#f8fafc",
        },
      ],
      demoUrl: "https://canopy-olive-eta.vercel.app",
      githubUrl: "https://github.com/edelnino/canopy",
      status: "Completed",
      year: "2026",
    },
    {
      id: "takarasa",
      title: "Takarasa — Calorie-Tracking & Healthy Food Delivery App",
      category: "Mobile / UI/UX Prototype",
      badge: "MOBILE UI/UX",
      description:
        "Interactive Figma mobile product prototype for health-conscious food delivery. Combines daily macronutrient & calorie targeting with live driver delivery tracking (25–35 min status stepper) and verified customer meal ratings.",
      highlights: [
        "Designed a complete mobile UI/UX design system and interactive user flows in Figma tailored for users tracking daily nutritional and calorie goals",
        "Prototyped a live courier tracking interface with real-time map positioning, driver identity card, and multi-stage order progress stepper",
        "Created intuitive meal discovery cards, delivery promo modules, and post-delivery rating & review screens",
      ],
      stack: ["Figma", "UI/UX Design", "Interactive Prototyping", "Design Systems", "Mobile UX"],
      images: [
        {
          src: "/projects/takarasa-home.jpg",
          label: "Home & Healthy Menu",
          bg: "#f4efe6",
        },
        {
          src: "/projects/takarasa-tracking.jpg",
          label: "Live Driver Tracking",
          bg: "#f4efe6",
        },
        {
          src: "/projects/takarasa-orders.png",
          label: "Order History & Ratings",
          bg: "#f4efe6",
        },
      ],
      demoUrl:
        "https://www.figma.com/proto/MP3BrHioTT8CjabdVrLZXw/Food-Delivery?node-id=5-681&starting-point-node-id=10%3A768&t=0UaXJDrGcqWlWH1X-1",
      githubUrl: "https://github.com/edelnino",
      status: "Prototype",
      year: "2025",
    },
  ] as Project[],

  skills: [
    {
      name: "Frontend & Web",
      slot: "SLOT 01 // INTERFACE",
      items: [
        { name: "React 19 & Next.js", tag: "Primary", iconKey: "react" },
        { name: "TypeScript & JavaScript (ES6+)", tag: "Core", iconKey: "ts" },
        { name: "Tailwind CSS & Motion", tag: "Styling", iconKey: "tailwind" },
        { name: "HTML5, CSS3 & Responsive UI", tag: "Web", iconKey: "nextjs" },
        { name: "Vite & Modern Frontend Tooling", tag: "Build", iconKey: "vite" },
      ],
    },
    {
      name: "Mobile & 3D Interactive",
      slot: "SLOT 02 // PLATFORMS",
      items: [
        { name: "Kotlin, Jetpack Compose & Material 3", tag: "Android", iconKey: "kotlin" },
        { name: "Three.js & React Three Fiber", tag: "3D Web", iconKey: "threejs" },
        { name: "Mobile App Development & MVVM", tag: "Architecture", iconKey: "androidstudio" },
        { name: "Figma Design Systems & Prototyping", tag: "UI/UX", iconKey: "cloud" },
      ],
    },
    {
      name: "Backend & Databases",
      slot: "SLOT 03 // LOGIC & DATA",
      items: [
        { name: "Laravel (PHP) & Blade MVC", tag: "Framework", iconKey: "laravel" },
        { name: "Supabase (PostgreSQL, RLS & Realtime)", tag: "BaaS", iconKey: "supabase" },
        { name: "Golang & C / C++", tag: "Systems", iconKey: "go" },
        { name: "MySQL & Relational DB Design", tag: "Database", iconKey: "mysql" },
        { name: "RESTful APIs & WebSockets", tag: "Integration", iconKey: "api" },
      ],
    },
    {
      name: "Workflow & Tools",
      slot: "SLOT 04 // ARSENAL",
      items: [
        { name: "Git & GitHub Collaboration", tag: "VCS", iconKey: "git" },
        { name: "Postman & API Testing", tag: "API", iconKey: "postman" },
        { name: "Vercel Cloud Deployment", tag: "Hosting", iconKey: "nextjs" },
        { name: "Node.js & npm Ecosystem", tag: "Runtime", iconKey: "node" },
      ],
    },
  ] as SkillCategory[],

  timeline: [
    {
      period: "2023 - Present",
      role: "Undergraduate in Computer Science",
      organization: "Bina Nusantara (BINUS) University",
      description:
        "Pursuing Bachelor of Computer Science (GPA: 3.04 / 4.00) with core coursework in Data Structures & Algorithms, Object-Oriented Programming, Software Engineering, Database Technology, Web Programming, UI/UX Research & Design, and Mobile Application Development.",
      type: "Education",
    },
    {
      period: "July 2024 - Sept 2024",
      role: "Freshman Leader (FL) — First Year Program",
      organization: "BINUS University – Student Development Center",
      description:
        "Selected as a Freshman Leader mentoring and guiding 30+ incoming freshmen through academic transition and campus culture adaptation. Delivered orientation seminars on university systems and Binusian core values, led team-building sessions, and provided 1-on-1 peer counseling.",
      type: "Experience",
    },
    {
      period: "Sept 2025 - Jan 2026",
      role: "Freshman Partner (FP) — First Year Program",
      organization: "BINUS University – Student Development Center",
      description:
        "Continued mentoring incoming freshmen throughout their first year (semesters 1 and 2) in the First Year Program. Guided students in adapting to BINUS academic systems, campus regulations, and university rhythm while building communication, planning, collaboration, and adaptability skills.",
      type: "Experience",
    },
    {
      period: "2025 - 2026",
      role: "Full-Stack, Mobile & 3D Web Developer",
      organization: "Collaborative & Academic Engineering Projects",
      description:
        "Shipped Website Rolleum (React 19, TypeScript, Three.js 3D D20 Relic, bilingual EN/ID hub), collaborated on D&D Campaign Companion (Kotlin, Jetpack Compose, Supabase Realtime), and built Sinar Abadi (AI logistics e-commerce), DeBouquets (Laravel 12 + MySQL finance module), CanopyMembrane (B2B corporate portal), and Takarasa (Figma mobile UX).",
      type: "Experience",
    },
    {
      period: "Current Quest",
      role: "Seeking Full-Stack & Mobile Dev Internships",
      organization: "Target: 2026 • Full-Stack Web & Mobile Development",
      description:
        "Actively seeking 2026 internship opportunities to contribute production code across React, Next.js, TypeScript, Laravel, Kotlin (Jetpack Compose), and Supabase engineering teams.",
      type: "Milestone",
    },
  ] as TimelineItem[],

  certificates: [
    {
      id: "cert-freshman-leader",
      title: "Freshman Leader (FL) — First Year Program Certification",
      issuer: "BINUS University — Student Development Center",
      issueDate: "Sept 2024",
      category: "Leadership & Mentoring",
      credentialId: "BINUS-FYP-FL-2024",
      summary:
        "Officially certified Freshman Leader for BINUS University's First Year Program (July–Sept 2024). Mentored 30+ incoming students, facilitated orientation seminars, coordinated team-building workshops, and led 1-on-1 academic transition guidance.",
    },
    {
      id: "cert-binus-cs",
      title: "B.Comp.Sc. Software Engineering & UI/UX Track",
      issuer: "Bina Nusantara (BINUS) University",
      issueDate: "2023 – Present",
      category: "Computer Science (GPA 3.04/4.00)",
      credentialId: "BINUS-CS-2026",
      summary:
        "Completed core Computer Science curriculum covering Data Structures & Algorithms, Software Engineering, Database Technology, Web Programming, Mobile Application Development, and User Experience Research & Design.",
    },
  ] as Certificate[],
};
