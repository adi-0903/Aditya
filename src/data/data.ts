export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "work" | "education";
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  metric: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  featured: boolean;
}

export interface ArtPiece {
  id: string;
  code: string;
  title: string;
  client: string;
  category: "AI Microdrama" | "Commercial Ads" | "Corporate & Social";
  aspect: "portrait" | "landscape" | "square";
  durationOrSpec: string;
  scopeBadge: string;
  deliverable: string;
  ndaStatus: string;
  tools: string[];
  promptNote: string;
  workflowNote: string;
  image: string;
  videoUrl?: string;
  imageAlt: string;
}

export interface CapabilityProof {
  summary: string;
  projectLabel: string;
  href: string;
}

export interface CapabilityGroup {
  id: "ai" | "fullstack" | "mobile-realtime" | "genai";
  title: string;
  outcome: string;
  tools: string[];
  proofs: CapabilityProof[];
  spanClass: string;
}

export interface SkillMeterItem {
  name: string;
  level: "Expert" | "Advanced" | "Working knowledge";
  dots: 1 | 2 | 3 | 4 | 5;
  progress: number;
  category: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  detail: string;
}

export interface MarqueeLogoItem {
  name: string;
  color: string;
  badge: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

/**
 * ============================================================================
 * CENTRAL PORTFOLIO DATA (Synced with Aditya Singhal's Resume)
 * ============================================================================
 * Update project `liveUrl` / `githubUrl` links here as needed, and drop your
 * formatted PDF resume at `/public/resume/Aditya_Singhal_Resume.pdf`.
 * ============================================================================
 */

export const siteConfig = {
  name: "Aditya Singhal",
  shortName: "AS.",
  location: "Ludhiana, Punjab, India",
  availabilityNote: "Open to work · India / Remote / Relocation",
  statusText: "Open to work · India / Remote / Relocation",
  email: "singhaladitya617@gmail.com",
  phone: "+91-7009812679",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://adityasinghal.dev",
  resumePath:
    "https://drive.google.com/file/d/1FRjSC2IFdUX33RqdT06b90pdFyQxEX-Z/view?usp=sharing",
  resumeFileName: "Aditya_Singhal_Resume.pdf",
  aboutImage: "/about.jpg",
  aboutImageAlt: "Aditya Singhal — builder and generative AI artist",
  heroShowcaseModes: [
    {
      id: "llm",
      tab: "LLM + Graph",
      project: "MentIQ Engine",
      endpoint: "POST /api/v1/tutor/reason",
      latency: "142ms p95",
      pipeline: ["Groq Llama 3", "Knowledge Graph", "Redis + Elastic"],
      summary: "21 domain microservices sustaining sub-200ms tutoring & adaptive flashcards across iOS, Android & Web.",
      metricLabel: "Throughput",
      metricValue: "21 Microservices",
    },
    {
      id: "vision",
      tab: "Vision CV",
      project: "Face & Parking AI",
      endpoint: "STREAM /cv/yolov8-infer",
      latency: "30 FPS Live",
      pipeline: ["YOLOv8 Track", "FaceNet / DeepFace", "Temporal Smoother"],
      summary: "Zero-flicker identity & emotion detection plus auto-derived aerial parking geometry without hardcoded coordinates.",
      metricLabel: "Stability",
      metricValue: "Temporal Locked",
    },
    {
      id: "pwa",
      tab: "Offline PWA",
      project: "Kisan Sathi",
      endpoint: "SYNC indexeddb://local-queue",
      latency: "0ms Offline",
      pipeline: ["Gemini Vision", "React 19 PWA", "EN / HI / PA"],
      summary: "Photo crop-disease diagnosis & weather-aware spray advisories with seamless client persistence on reconnect.",
      metricLabel: "Availability",
      metricValue: "100% Offline-First",
    },
  ],
  roles: [
    "Full Stack Developer",
    "AI Engineer",
    "Frontend Engineer",
    "Gen AI Artist",
  ],
  heroHeadlineLines: [
    { text: "I build", accentWord: "" },
    { text: "AI products", accentWord: "AI" },
    { text: "that ship.", accentWord: "ship" },
  ],
  heroValueProp: "I build AI products that ship.",
  heroSubcopy:
    "Shipping real-time computer vision, Llama 3 & Gemini Vision workflows, and sub-200ms Django & Next.js apps—turning complex ML into fast, reliable products.",
  heroStats: [
    { value: 7, suffix: "+", label: "projects shipped" },
    { value: 12, suffix: "", label: "months of internship experience" },
    { value: 20, suffix: "+", label: "technologies" },
  ],
  heroFloatingChips: [
    {
      title: "React · Next.js",
      subtitle: "60fps UI & Offline PWAs",
      position: "top-4 -left-4 sm:-left-8",
      delay: 0,
      mobileVisible: true,
    },
    {
      title: "FastAPI · Django",
      subtitle: "Sub-200ms Microservices",
      position: "top-16 -right-4 sm:-right-8",
      delay: 0.7,
      mobileVisible: true,
    },
    {
      title: "LLMs · RAG",
      subtitle: "Groq Llama 3 · Gemini Vision",
      position: "bottom-24 -left-4 sm:-left-10",
      delay: 1.3,
      mobileVisible: false,
    },
    {
      title: "Gen AI Video",
      subtitle: "Higgsfield · Flux · Firefly",
      position: "bottom-14 -right-3 sm:-right-7",
      delay: 1.9,
      mobileVisible: false,
    },
  ],
  currentlyBuilding: {
    label: "Currently building",
    project: "Ember & Stone",
    detail: "Full-stack dining, QR passes & audio lounge",
    href: "#project-ember-stone",
  },
  heroTechMarquee: [
    "Next.js",
    "React 19",
    "Python",
    "Django REST",
    "FastAPI",
    "TypeScript",
    "PostgreSQL",
    "YOLOv8",
    "Gemini Vision",
    "Redis & Celery",
    "Docker",
    "Tailwind CSS",
  ],
  socialLinks: [
    {
      label: "GitHub",
      handle: "adi-0903",
      href: "https://github.com/adi-0903",
    },
    {
      label: "LinkedIn",
      handle: "aditya1803",
      href: "https://www.linkedin.com/in/aditya1803",
    },
    {
      label: "Email",
      handle: "singhaladitya617@gmail.com",
      href: "mailto:singhaladitya617@gmail.com",
    },
  ] satisfies SocialLink[],
};

export const aboutData = {
  eyebrow: "01 / About",
  headline: "Engineer by craft, visual storyteller by curiosity.",
  storyBadge: "CODE → AI → DIRECTION",
  storyLeadStart: "I don't just train models — ",
  storyLeadAccent: "I ship the whole product.",
  storyChapters: [
    {
      step: "01",
      tag: "CS Foundations",
      title: "B.Tech CSE at LPU → Full-Stack Craft",
      detail:
        "Started building Django APIs and fast React interfaces—obsessing over clean schemas, caching, and zero-lag UX.",
    },
    {
      step: "02",
      tag: "Production AI",
      title: "Netpy Technologies, Bangalore",
      detail:
        "Wired real-time ML inference into enterprise Django backends, shipping 3+ AI web apps and cutting manual review cycles by ~35%.",
    },
    {
      step: "03",
      tag: "Scale & Story",
      title: "Teevra Studios + MBA Business Analytics",
      detail:
        "Directed 3+ AI microdramas (10+ episodes) & banking ads, now pairing engineering with an MBA in Business Analytics for real business ROI.",
    },
  ],
  storyHighlights: [
    "~35% Review Cycles Cut",
    "3+ Enterprise AI Apps",
    "3+ Microdramas · 10+ Eps",
  ],
  stats: [
    {
      value: 21,
      suffix: "",
      label: "Microservices Architected",
      detail: "Sub-200ms across 17 route groups",
    },
    {
      value: 35,
      suffix: "%",
      label: "Manual Review Reduction",
      detail: "End-to-end AI pipelines at Netpy",
    },
    {
      value: 7,
      suffix: "+",
      label: "Gen AI Campaigns Shipped",
      detail: "Microdramas & brand visuals at Teevra",
    },
  ] satisfies StatItem[],
  education: [
    {
      degree: "B.Tech — Computer Science & Engineering",
      institution: "Lovely Professional University (LPU)",
      period: "Aug 2022 – Jul 2026",
      detail: "CGPA: 7.7 / 10 · Graduated",
      progress: 100,
      status: "Completed",
    },
    {
      degree: "MBA — Business Analytics",
      institution: "Lovely Professional University (LPU)",
      period: "Aug 2026 – Jul 2028",
      detail: "Applied analytics & AI product strategy",
      progress: 28,
      status: "In Progress",
    },
  ],
  experienceSnapshot: [
    {
      role: "AI + Full-Stack Developer Intern",
      org: "Netpy Technologies · Bangalore",
      period: "Aug 2025 – Aug 2026",
      note: "3+ AI web apps shipped · ~35% faster review cycles",
    },
    {
      role: "Generative AI Artist",
      org: "Teevra Studios · Remote",
      period: "May 2026 – Sep 2026",
      note: "7+ microdrama & brand ad pipelines",
    },
  ],
  bentoTechChips: [
    "Python",
    "Next.js",
    "React 19",
    "Django REST",
    "FastAPI",
    "TypeScript",
    "PostgreSQL",
    "YOLOv8",
    "Gemini Vision",
    "Redis & Celery",
    "React Native",
    "Docker",
  ],
  locationCard: {
    city: "Ludhiana, Punjab, India",
    availability: "Open to remote worldwide & relocation",
    timezone: "IST (UTC +05:30)",
  },
  strengths: [
    {
      id: "e2e",
      title: "Shipping end-to-end products",
      detail: "From Postgres schemas and Celery workers to 60fps React interfaces.",
    },
    {
      id: "ai-value",
      title: "Turning AI into real user value",
      detail: "Grounded CV & LLM pipelines built for low latency, not demos.",
    },
    {
      id: "local-markets",
      title: "Building for local markets",
      detail: "Offline-first PWAs & multilingual UX tailored for real Indian workflows.",
    },
  ],
  beyondCode: {
    eyebrow: "Beyond code",
    title: "Hindi Content & Gen AI Art",
    summary:
      "Outside engineering, I run Hindi content channels breaking down tech and creative workflows, and direct AI microdramas & brand visuals.",
    hoverReveal:
      "7+ commercial campaigns directed using Higgsfield, Flux, Adobe Firefly & Midjourney—blending storytelling with parameterized prompt systems.",
  },
  certifications: [
    {
      title: "Automation Associate Developer",
      issuer: "ICT Academy",
    },
    {
      title: "Introduction to IoT",
      issuer: "NPTEL",
    },
  ] satisfies CertificationItem[],
};

export const experiences: ExperienceItem[] = [
  {
    id: "netpy-technologies",
    role: "AI + Full-Stack Developer Intern",
    organization: "Netpy Technologies",
    location: "Bangalore, Karnataka",
    period: "Aug 2025 – Aug 2026",
    type: "work",
    summary:
      "Enterprise IT services firm (custom software, cloud & AI consulting, mobile apps). Engineered production ML inference services and React + DRF web platforms.",
    highlights: [
      "Integrated ML inference pipelines into Django REST Framework backends handling real-time requests, deploying 3+ production AI-enabled web applications for enterprise clients (React + DRF).",
      "Built real-time AI features and automated data pipelines end-to-end, plus frontend components visualizing model outputs — reducing client manual review cycles by approximately 35%.",
      "Introduced Pytest-based automated testing and GitHub Actions CI/CD pipelines, improving deployment reliability and release consistency across AI-enabled client products.",
      "Collaborated across cloud and AI consulting engagements, delivering enterprise-grade full-stack AI software.",
    ],
    stack: [
      "Python",
      "ML Inference Pipelines",
      "Django REST Framework",
      "React",
      "Pytest",
      "GitHub Actions",
    ],
  },
  {
    id: "teevra-studios",
    role: "Generative AI Artist",
    organization: "Teevra Studios",
    location: "Remote",
    period: "May 2026 – Sep 2026",
    type: "work",
    summary:
      "Engineered repeatable, parameterized generative AI pipelines to deliver production-quality visual assets and microdramas for corporate clients.",
    highlights: [
      "Engineered parameterized generative AI pipelines (Higgsfield, Adobe Firefly, Flux, Midjourney) for multi-asset corporate campaigns.",
      "Shipped 7+ projects spanning AI-generated microdramas, brand advertisements, and corporate/social campaign content.",
      "Directed end-to-end microdrama production maintaining character and scene consistency across sequential shots and episodes.",
      "Built reusable prompt templates and style presets to produce ad creatives at speed, reducing turnaround time on repeat asset requests.",
    ],
    stack: [
      "Higgsfield",
      "Adobe Firefly",
      "Flux",
      "Midjourney",
      "Parameterized Gen AI Pipelines",
    ],
  },
  {
    id: "lpu-mba",
    role: "MBA — Business Analytics",
    organization: "Lovely Professional University",
    location: "Phagwara, Punjab",
    period: "Aug 2026 – Jul 2028",
    type: "education",
    summary:
      "Pursuing graduate training in business analytics to connect AI engineering architecture directly to unit economics, product telemetry, and enterprise strategy.",
    highlights: [
      "Combining quantitative analytics (Power BI, SQL, Streamlit) with production ML architecture.",
    ],
    stack: ["Business Analytics", "Power BI", "SQL", "Product Telemetry"],
  },
  {
    id: "lpu-btech",
    role: "B.Tech — Computer Science & Engineering",
    organization: "Lovely Professional University",
    location: "Phagwara, Punjab",
    period: "Aug 2022 – Jul 2026",
    type: "education",
    summary:
      "Graduated with 7.7 / 10 CGPA while architecting distributed AI learning platforms, computer-vision pipelines, and offline-first web applications.",
    highlights: [
      "Graduated July 2026 (CGPA 7.7 / 10); certified Automation Associate Developer (ICT Academy) & Introduction to IoT (NPTEL).",
    ],
    stack: ["Python", "C++", "Algorithms", "Computer Vision", "Systems"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "ember-stone",
    index: "01",
    title: "Ember & Stone",
    tagline:
      "Full-stack luxury dining & cocktail alchemy platform with QR VIP check-in",
    category: "Full-Stack / Interactive Web",
    year: "2026",
    metric:
      "Real-time table reservations, QR host check-in, HTML VIP passes & 320kbps audio lounge",
    problem:
      "Hospitality websites rarely bridge editorial brand storytelling with operational workflows like live table booking, dietary menu filtering, and host-stand check-ins.",
    solution:
      "Built a full-stack React 19 + TypeScript + Vite + Express platform featuring a 5-second cinematic splash, dietary-filtered gastronomy menus, an interactive Cocktail Alchemy Lab, automated HTML VIP pass delivery, and a 320kbps Hearth Lounge music streamer.",
    outcome:
      "Shipped a cohesive, Motion-powered hospitality experience uniting front-of-house reservation operations and interactive dining discovery.",
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Vite",
      "Express",
      "Motion",
    ],
    liveUrl: "https://ember-stone.ai.studio/",
    githubUrl: "https://github.com/adi-0903/Ember-Stone",
    image: "/images/projects/ember-stone.svg",
    imageAlt:
      "Ember and Stone full-stack steakhouse and cocktail alchemy web platform preview",
    accentColor: "#D97706",
    featured: true,
  },
  {
    id: "heritage-brews",
    index: "02",
    title: "Heritage Brews",
    tagline:
      "Archival luxury e-commerce sanctuary celebrating 130 years of Indian tea & coffee",
    category: "Full-Stack / Luxury E-Commerce",
    year: "2026",
    metric:
      "4 curated shopping wings, Imperial Command admin dashboard & Cloudinary media pipeline",
    problem:
      "Artisanal beverage storefronts often feel transactional and fail to connect rare regional harvests, gifting curation, and real-time inventory management.",
    solution:
      "Built a React 19 + Vite + Framer Motion frontend paired with Django REST Framework, Neon PostgreSQL, Cloudinary image inscription, JWT + Google OAuth 2.0, and WhatsApp Checkout ordering across Estate Vault, Royal Menu, Sommelier Curations, and Gift Vault modules.",
    outcome:
      "Delivered a museum-grade digital storefront with estate-type filtering, depleted Vault Sealed states, patron registry analytics, and unified admin inventory control.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Django REST",
      "PostgreSQL (Neon)",
      "Cloudinary",
      "JWT & Google OAuth",
    ],
    liveUrl: "https://heritage-brews.vercel.app/",
    githubUrl: "https://github.com/adi-0903/Heritage-Brews",
    image: "/images/projects/heritage-brews.svg",
    imageAlt:
      "Heritage Brews luxury Indian tea and coffee e-commerce platform preview",
    accentColor: "#F4C430",
    featured: true,
  },
  {
    id: "mentiq",
    index: "03",
    title: "MentIQ",
    tagline: "Tri-Platform AI E-Learning Ecosystem (iOS, Android & Web)",
    category: "Distributed AI / EdTech",
    year: "Oct 2025 – May 2026",
    metric:
      "Sub-200ms response times across 21 domain microservices & 17 API route groups",
    problem:
      "Standard e-learning tools separate students, mentors, and live sessions while offering generic static content instead of personalized, real-time tutoring.",
    solution:
      "Integrated a Groq + Llama 3 LLM tutor with a per-course knowledge graph tracking quiz accuracy and time-on-task, Celery/Beat adaptive study & flashcard pipelines, Redis + Elasticsearch search, and live Jitsi Meet classrooms with WebSocket chat, Stripe, and Firebase OTP.",
    outcome:
      "Delivered a distributed tri-platform ecosystem across iOS, Android (React Native Expo), and Web (React + Vite) sustaining sub-200ms latency under real-time load.",
    stack: [
      "Groq + Llama 3",
      "Django REST",
      "Celery & Beat",
      "Redis",
      "Elasticsearch",
      "PostgreSQL",
      "React Native (Expo)",
      "React + Vite",
    ],
    liveUrl: "https://ment-iq.vercel.app",
    githubUrl: "https://github.com/adi-0903/E-learningApp-MentIQ",
    image: "/images/projects/mentiq.svg",
    imageAlt:
      "MentIQ tri-platform AI e-learning ecosystem with Groq Llama 3 tutor and Jitsi classrooms",
    accentColor: "#6366F1",
    featured: true,
  },
  {
    id: "mind-matrix",
    index: "04",
    title: "Mind Matrix",
    tagline: "Full-stack blogging, structured series & community events platform",
    category: "Full-Stack Web Platform",
    year: "2025",
    metric:
      "Dual Auth (JWT auto-refresh + Google OAuth 2.0) with Series, Seasons & Episodes",
    problem:
      "Technical publishers needed a cohesive platform connecting standalone articles and structured multi-part series with community events and reader engagement.",
    solution:
      "Built a React + Vite frontend with Framer Motion micro-interactions backed by Django REST Framework and PostgreSQL (Neon), featuring dual JWT + Google OAuth 2.0 auth, threaded comments, social likes, and newsletter mailing lists.",
    outcome:
      "Shipped a responsive full-stack publishing and event-management platform supporting standalone posts alongside structured Series, Seasons, and Episodes.",
    stack: [
      "React + Vite",
      "Framer Motion",
      "Django REST Framework",
      "PostgreSQL (Neon)",
      "JWT & Google OAuth 2.0",
    ],
    liveUrl: "https://matrix-henna-nine.vercel.app/",
    githubUrl: "https://github.com/adi-0903/Matrix",
    image: "/images/projects/mind-matrix.svg",
    imageAlt:
      "Mind Matrix full-stack blogging, structured series and community events platform",
    accentColor: "#E85D2A",
    featured: true,
  },
  {
    id: "kisan-sathi",
    index: "05",
    title: "Kisan Sathi",
    tagline: "Offline-first, multilingual AI agritech PWA for Indian farmers",
    category: "Gemini Vision / Offline PWA",
    year: "2025",
    metric:
      "100% offline client persistence (IndexedDB) across English, Hindi & Punjabi",
    problem:
      "Rural farmers face spotty field connectivity and language barriers when diagnosing crop diseases or timing pesticide sprays around shifting weather.",
    solution:
      "Integrated Gemini Vision for photo-based crop-disease diagnosis and weather-aware spray advisories tied to crop stage, paired with a React 19 + TypeScript + Express PWA storing crop, soil-health, livestock/dairy, and finance records in IndexedDB with autosync.",
    outcome:
      "Delivered reliable field operation offline in English, Hindi, and Punjabi with seamless background synchronization on reconnect.",
    stack: [
      "Gemini Vision",
      "React 19",
      "TypeScript",
      "Express",
      "IndexedDB (idb-keyval)",
      "PWA",
    ],
    liveUrl: "https://kisan-saathi-zboa.onrender.com/",
    githubUrl: "https://github.com/adi-0903/Kisan-sathi",
    image: "/images/projects/kisan-sathi.svg",
    imageAlt:
      "Kisan Sathi Gemini Vision crop diagnosis and offline-first multilingual PWA",
    accentColor: "#38B068",
    featured: true,
  },
  {
    id: "ai-parking-analytics",
    index: "06",
    title: "AI Parking Analytics",
    tagline: "Aerial/top-down drone parking occupancy detection & live overlays",
    category: "Computer Vision / Drone Analytics",
    year: "2025",
    metric:
      "Zero hardcoded coordinates — auto-derives slot layout directly from aerial video geometry",
    problem:
      "Conventional parking vision systems require brittle manual polygon annotation for every camera angle and fail when drone perspectives shift.",
    solution:
      "Engineered a computer-vision pipeline combining background subtraction, contour detection, and YOLOv8 to detect parked and moving vehicles, auto-deriving parking-slot layouts directly from video geometry.",
    outcome:
      "Tracked per-slot occupancy across frames automatically and rendered live slot status and lot-level analytics overlays onto compressed output video.",
    stack: ["Python", "OpenCV", "YOLOv8", "Contour Geometry"],
    githubUrl: "https://github.com/adi-0903/ai-parking-analytics",
    image: "/images/projects/ai-parking-analytics.svg",
    imageAlt:
      "AI Parking Analytics aerial drone parking occupancy detection with auto-derived slot geometry",
    accentColor: "#10B981",
    featured: true,
  },
  {
    id: "face-expression-detector",
    index: "07",
    title: "Face Expression Detector",
    tagline:
      "Real-time multi-model face recognition, emotion & gender detection pipeline",
    category: "Computer Vision / ML Pipeline",
    year: "2025",
    metric:
      "3-model live inference chain (YOLOv8 + FaceNet + DeepFace) with temporal flicker suppression",
    problem:
      "Raw frame-by-frame webcam vision models suffer from bounding-box jitter and noisy emotion/identity flickering in live video streams.",
    solution:
      "Built a unified Python inference pipeline combining YOLOv8 for face detection/tracking, FaceNet embeddings for known-faces identity matching, DeepFace for emotion & gender classification, and a custom temporal smoother.",
    outcome:
      "Stabilized identity and emotion predictions on live webcam feeds by eliminating frame-to-frame prediction flicker without sacrificing real-time throughput.",
    stack: ["Python", "YOLOv8", "FaceNet", "DeepFace", "OpenCV"],
    githubUrl: "https://github.com/adi-0903/Face-Expression-Detector",
    image: "/images/projects/face-recognition.svg",
    imageAlt:
      "Face Expression Detector real-time face recognition and emotion detection pipeline",
    accentColor: "#0EA5E9",
    featured: true,
  },
];

export const aiStudioData = {
  eyebrow: "04 / GEN AI STUDIO · TEEVRA STUDIOS",
  headline: "NDA Vault — Microdramas & Commercial Ads.",
  subcopy:
    "At Teevra Studios (May – Sep 2026), I directed 3+ AI microdrama series (10+ episodes), national banking ad campaigns, and corporate visual suites. Client footage is protected under NDA—inspect the production pipelines below or request a private live screening.",
  highlights: [
    { label: "AI Microdramas", value: "3+ Dramas · 10+ Episodes" },
    { label: "Commercial Ads", value: "Banking, D2C & Enterprise" },
    { label: "Pipeline Stack", value: "Higgsfield · Firefly · Flux · Midjourney" },
  ],
};

export const artPieces: ArtPiece[] = [
  {
    id: "teevra-nda-microdrama",
    code: "VAULT-01",
    title: "Episodic AI Microdrama Series",
    // Note: Kept NDA-safe by default. Replace with "Dashverse" only if your contract permits public credit.
    client: "OTT Microdrama Platform · Confidential Client",
    category: "AI Microdrama",
    aspect: "portrait",
    durationOrSpec: "3+ Dramas · 10+ Episodes · 9:16",
    scopeBadge: "3+ Dramas / 10+ Eps",
    deliverable:
      "End-to-end AI microdrama direction with multi-episode character & scene continuity",
    ndaStatus: "NDA PROTECTED · PRIVATE SCREENING ON REQUEST",
    tools: ["Higgsfield", "Flux", "Midjourney", "Character Seed Lock"],
    promptNote:
      "Directed dramatic narrative sequences across wide establishing shots, over-the-shoulder dialogue, and tight emotional close-ups formatted for mobile-first 9:16 viewing.",
    workflowNote:
      "Built repeatable character-anchor references and lighting presets so protagonist likeness, wardrobe, and set continuity held steady across 3+ dramas and 10+ episodes.",
    image: "/images/art/teevra-01.svg",
    imageAlt: "NDA protected preview plate for episodic AI microdrama series",
  },
  {
    id: "teevra-nda-banking-ads",
    code: "VAULT-02",
    title: "National Banking Commercial Ad Campaigns",
    // Note: Kept NDA-safe by default. Replace with "Kotak Bank" only if your contract permits public credit.
    client: "Leading Private-Sector Bank · Confidential Client",
    category: "Commercial Ads",
    aspect: "landscape",
    durationOrSpec: "Multi-Spot · 16:9 & 9:16",
    scopeBadge: "BFSI Commercials",
    deliverable:
      "Brand-compliant AI video & visual ad creatives built for national financial campaigns",
    ndaStatus: "NDA PROTECTED · PRIVATE SCREENING ON REQUEST",
    tools: ["Higgsfield", "Adobe Firefly", "Flux", "Brand Style Presets"],
    promptNote:
      "Crafted clean, trust-focused commercial compositions adhering to strict financial brand guidelines, typography safe-zones, and warm studio lighting.",
    workflowNote:
      "Engineered parameterized prompt templates and Adobe Firefly commercial-safe asset passes to generate compliant campaign variants rapidly across review cycles.",
    image: "/images/art/teevra-02.svg",
    imageAlt: "NDA protected preview plate for commercial banking AI ad campaigns",
  },
  {
    id: "teevra-nda-d2c-variants",
    code: "VAULT-03",
    title: "D2C Launch & Multi-Variant Ad Engine",
    client: "Consumer & Retail Brands · Confidential Clients",
    category: "Commercial Ads",
    aspect: "square",
    durationOrSpec: "6+ Format Exports · 1:1 / 4:5 / 9:16",
    scopeBadge: "Rapid Ad Variants",
    deliverable:
      "High-speed paid social ad suites and product packshot motion variants",
    ndaStatus: "NDA PROTECTED · PRIVATE SCREENING ON REQUEST",
    tools: ["Midjourney", "Adobe Firefly", "Flux", "Parameterized Pipelines"],
    promptNote:
      "Studio tabletop hero shots and seasonal ad hooks engineered for rapid A/B creative testing across Meta, YouTube Shorts, and performance channels.",
    workflowNote:
      "Reduced turnaround time on repeat client asset requests by standardizing reusable style presets and aspect-ratio framing templates.",
    image: "/images/art/teevra-04.svg",
    imageAlt: "NDA protected preview plate for D2C multi-variant ad suite",
  },
  {
    id: "teevra-nda-corporate-films",
    code: "VAULT-04",
    title: "Enterprise Corporate & Social Campaign Suite",
    client: "Enterprise & Agency Clients · Teevra Studios",
    category: "Corporate & Social",
    aspect: "landscape",
    durationOrSpec: "7+ Shipped Projects · Multi-Format",
    scopeBadge: "7+ Client Projects",
    deliverable:
      "Corporate keynote openers, brand explainers, and high-engagement social video reels",
    ndaStatus: "NDA PROTECTED · PRIVATE SCREENING ON REQUEST",
    tools: ["Higgsfield", "Flux", "Adobe Firefly", "Midjourney"],
    promptNote:
      "Executive-grade architectural motion, sculpted lighting transitions, and cohesive campaign art direction tailored to each client brief.",
    workflowNote:
      "Delivered end-to-end from storyboard concepting to final graded sequences—combining multi-model generation with repeatable pipeline parameters.",
    image: "/images/art/teevra-03.svg",
    imageAlt: "NDA protected preview plate for corporate and social AI video campaigns",
  },
];

export const capabilitiesData = {
  eyebrow: "05 / Capabilities",
  headline: "What I can build for you",
  subcopy:
    "Four core engineering and creative pillars—click or hover any card to inspect real systems I've shipped across my projects.",
  groups: [
    {
      id: "ai",
      title: "AI Engineering",
      outcome:
        "Production LLM tutors, RAG pipelines, and real-time computer vision served at sub-200ms latency.",
      tools: ["Python", "LLMs & RAG", "YOLOv8 / OpenCV", "Gemini Vision", "ML Inference"],
      spanClass: "md:col-span-6 lg:col-span-7",
      proofs: [
        {
          summary:
            "Built a Groq + Llama 3 tutoring service paired with a per-course knowledge graph tracking quiz accuracy.",
          projectLabel: "MentIQ",
          href: "#project-mentiq",
        },
        {
          summary:
            "Chained YOLOv8, FaceNet embeddings, and DeepFace with temporal smoothing for live webcam recognition.",
          projectLabel: "Face Expression Detector",
          href: "#project-face-expression-detector",
        },
        {
          summary:
            "Integrated Gemini Vision disease triage in Kisan Sathi and geometry-aware drone detection in AI Parking Analytics.",
          projectLabel: "Kisan Sathi & Parking AI",
          href: "#project-kisan-sathi",
        },
      ],
    },
    {
      id: "fullstack",
      title: "Full Stack Development",
      outcome:
        "Resilient Django, FastAPI, and Next.js applications backed by PostgreSQL, Celery queues, and CI/CD.",
      tools: ["Django REST", "FastAPI", "React / Next.js", "PostgreSQL", "Celery & Redis"],
      spanClass: "md:col-span-6 lg:col-span-5",
      proofs: [
        {
          summary:
            "Architected 21 domain microservices with Celery/Beat pipelines, Redis caching, and Elasticsearch search.",
          projectLabel: "MentIQ",
          href: "#project-mentiq",
        },
        {
          summary:
            "Shipped structured Series/Seasons/Episodes publishing with JWT + Google OAuth 2.0 on Neon Postgres.",
          projectLabel: "Mind Matrix",
          href: "#project-mind-matrix",
        },
        {
          summary:
            "Delivered React 19 + Express VIP reservations, QR host check-in, and dietary menu filtering.",
          projectLabel: "Ember & Stone",
          href: "#project-ember-stone",
        },
      ],
    },
    {
      id: "mobile-realtime",
      title: "Mobile & Real-Time",
      outcome:
        "Offline-first PWAs, React Native mobile clients, and low-latency WebRTC / WebSocket rooms.",
      tools: ["React Native (Expo)", "WebRTC / LiveKit", "Jitsi & WebSockets", "Offline PWAs", "IndexedDB"],
      spanClass: "md:col-span-6 lg:col-span-5",
      proofs: [
        {
          summary:
            "Engineered client-side IndexedDB persistence and reconnect autosync across English, Hindi, and Punjabi.",
          projectLabel: "Kisan Sathi",
          href: "#project-kisan-sathi",
        },
        {
          summary:
            "Shipped iOS & Android apps with live Jitsi Meet classrooms, attendance sync, and WebSocket chat.",
          projectLabel: "MentIQ",
          href: "#project-mentiq",
        },
        {
          summary:
            "Built a lossless 320kbps audio lounge streamer alongside real-time table booking state.",
          projectLabel: "Ember & Stone",
          href: "#project-ember-stone",
        },
      ],
    },
    {
      id: "genai",
      title: "Generative AI Art",
      outcome:
        "Commercial AI video microdramas, multi-variant ad creatives, and reusable brand style presets.",
      tools: ["Higgsfield", "Adobe Firefly", "Flux", "Midjourney", "Parameterized Pipelines"],
      spanClass: "md:col-span-6 lg:col-span-7",
      proofs: [
        {
          summary:
            "Directed 3+ vertical AI microdramas (10+ episodes) maintaining character likeness and scene continuity.",
          projectLabel: "Teevra Microdramas",
          href: "#ai-studio",
        },
        {
          summary:
            "Engineered style presets to generate 16:9, 9:16, and 1:1 D2C brand ad variants at speed.",
          projectLabel: "Teevra Brand Ads",
          href: "#ai-studio",
        },
        {
          summary:
            "Shipped 7+ corporate and social media video campaigns using parameterized prompt pipelines.",
          projectLabel: "AI Studio Reel",
          href: "#ai-studio",
        },
      ],
    },
  ] satisfies CapabilityGroup[],
  skillMeters: [
    {
      name: "Python & Django REST",
      level: "Expert",
      dots: 5,
      progress: 92,
      category: "Backend & AI",
    },
    {
      name: "React, Next.js & TypeScript",
      level: "Expert",
      dots: 5,
      progress: 90,
      category: "Frontend",
    },
    {
      name: "LLMs, Gemini Vision & CV (YOLOv8)",
      level: "Advanced",
      dots: 4,
      progress: 84,
      category: "AI Engineering",
    },
    {
      name: "PostgreSQL, Redis & Celery",
      level: "Advanced",
      dots: 4,
      progress: 82,
      category: "Data & Queues",
    },
    {
      name: "Generative AI Video & Art Direction",
      level: "Advanced",
      dots: 4,
      progress: 86,
      category: "Creative AI",
    },
    {
      name: "FastAPI, React Native & WebRTC/LiveKit",
      level: "Working knowledge",
      dots: 3,
      progress: 70,
      category: "Mobile & Realtime",
    },
  ] satisfies SkillMeterItem[],
  processSteps: [
    {
      index: "01",
      title: "Understand",
      detail: "Map user constraints, latency budgets, and business goals.",
    },
    {
      index: "02",
      title: "Design",
      detail: "Architect clean schemas, API contracts, and tactile UI flows.",
    },
    {
      index: "03",
      title: "Build",
      detail: "Implement full-stack features, ML pipelines, and Pytest checks.",
    },
    {
      index: "04",
      title: "Ship",
      detail: "Deploy via CI/CD, measure telemetry, and iterate on real usage.",
    },
  ] satisfies ProcessStep[],
  marqueeRowOne: [
    { name: "Python", color: "#3776AB", badge: "PY" },
    { name: "React 19", color: "#61DAFB", badge: "RE" },
    { name: "Next.js", color: "var(--fg)", badge: "NX" },
    { name: "Django REST", color: "#44B78B", badge: "DJ" },
    { name: "FastAPI", color: "#009688", badge: "FA" },
    { name: "TypeScript", color: "#3178C6", badge: "TS" },
    { name: "PostgreSQL", color: "#4169E1", badge: "PG" },
    { name: "YOLOv8", color: "#0EA5E9", badge: "YV" },
  ] satisfies MarqueeLogoItem[],
  marqueeRowTwo: [
    { name: "Gemini Vision", color: "#8B5CF6", badge: "GV" },
    { name: "Llama 3 / Groq", color: "#F97316", badge: "LQ" },
    { name: "Celery & Beat", color: "#37814A", badge: "CE" },
    { name: "Redis", color: "#DC382D", badge: "RD" },
    { name: "Elasticsearch", color: "#00BFB3", badge: "ES" },
    { name: "React Native", color: "#38BDF8", badge: "RN" },
    { name: "Docker", color: "#2496ED", badge: "DK" },
    { name: "WebRTC / LiveKit", color: "#EC4899", badge: "WR" },
  ] satisfies MarqueeLogoItem[],
};

export const contactData = {
  eyebrow: "06 / Contact",
  headlineParts: [
    { text: "Let's ", accent: false },
    { text: "build", accent: true },
    { text: " something ", accent: false },
    { text: "great", accent: true },
    { text: " together", accent: false },
  ],
  warmCopy:
    "I'm currently open to full-time roles, internships, and select freelance builds across India and globally. Whether you need an AI Engineer, Full-Stack Developer, or Frontend specialist, let's connect.",
  availability: {
    status: "Open to work",
    responseTime: "Within 24 hours",
    timezoneLabel: "IST · UTC +5:30",
    locationBadge: "Ludhiana, India · Remote & Relocation",
  },
  subjectChips: ["Job opportunity", "Freelance project", "Collaboration"],
  quickTemplates: [
    {
      label: "AI / Full-Stack Role",
      subject: "Job opportunity",
      message:
        "Hi Aditya, we're hiring for an AI / Full-Stack Engineer role and loved your work on MentIQ and Netpy Technologies. Let's schedule a quick intro call.",
    },
    {
      label: "Private NDA Reel",
      subject: "Collaboration",
      message:
        "Hi Aditya, I'd like to request a private walkthrough of your Teevra Studios AI microdrama and commercial ad work.",
    },
    {
      label: "Product / MVP Build",
      subject: "Freelance project",
      message:
        "Hi Aditya, we're looking to build an AI-powered web product and would love to discuss scope, timeline, and architecture.",
    },
  ],
  nextSteps: [
    { step: "01", label: "Reply within 24h", detail: "Direct response from me, never automated." },
    { step: "02", label: "Architecture / Reel Sync", detail: "15-min call or live NDA walkthrough." },
    { step: "03", label: "Build & Ship", detail: "Clear milestones from Day 1." },
  ],
};
