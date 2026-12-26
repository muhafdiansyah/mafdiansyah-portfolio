export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  organizationSub?: string;
  location: string;
  period: string;
  type: "Full-Time" | "Freelance";
  summary: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  detail?: string;
}

export interface ActivityItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  index: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: "Muhammad Afdiansyah",
  shortName: "Afdiansyah",
  creativeAlias: "RayquazaMV",
  location: "Special Region of Yogyakarta, Indonesia",
  headline: {
    line1: "Systems architected",
    line2: "with clarity.",
    line3: "Stories cut",
    line4: "in motion.",
  },
  intro:
    "Information Technology graduate from Universitas Gadjah Mada bridging two distinct worlds: structured IT System Analysis & Project Management for enterprise digital products, and expressive Motion Design & Video Editing for global creators—supported by a foundation in UI/UX design.",
  disciplines: [
    "System Analysis & Project Management",
    "Motion Design & Video Editing",
    "UI/UX Design",
  ],
  contacts: {
    instagram: {
      label: "Instagram",
      handle: "@m.afdiansyah",
      url: "https://www.instagram.com/m.afdiansyah/",
    },
    whatsapp: {
      label: "WhatsApp",
      handle: "+62 812-7770-1712",
      raw: "081277701712",
      url: "https://wa.me/6281277701712",
    },
    linkedin: {
      label: "LinkedIn",
      handle: "Muhammad Afdiansyah",
      url: "https://www.linkedin.com/in/muhammad-afdiansyah-841798196/",
    },
    vgen: {
      label: "VGen",
      handle: "@rayquazamv",
      url: "https://vgen.co/rayquazamv",
    },
    x: {
      label: "X / Twitter",
      handle: "@rayquazamv",
      url: "https://x.com/rayquazamv",
    },
    discord: {
      label: "Discord",
      handle: "@rayquazamv",
      url: "https://discordapp.com/users/261727714371829760",
    },
    behance: {
      label: "Behance",
      handle: "behance.net/mafdiansyah",
      url: "https://www.behance.net/mafdiansyah",
    },
  },
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "quick-traktor",
    role: "Project Manager & System Analyst",
    organization: "QUICK Traktor",
    organizationSub: "CV Karya Hidup Sentosa",
    location: "Yogyakarta, Indonesia",
    period: "July 2024 — Present",
    type: "Full-Time",
    summary:
      "Leading end-to-end web and mobile software delivery across the SDLC—translating complex operational challenges into standardized, scalable enterprise systems and unified UI foundations.",
    highlights: [
      "Documented end-to-end system requirements including problem identification, requirement analysis, UI/UX specifications, access control matrices, process flows, use case diagrams, flowcharts, ERDs, and user manuals.",
      "Led cross-functional teams of designers and web/Android developers to build standardized UI design systems and front-end foundations, increasing application development efficiency by up to 40%.",
      "Managed project scope, workflow scheduling, task prioritization, and stakeholder alignment across enterprise ERP and internal ICT platforms.",
      "Established Quality Control (QC) standards alongside testers to enforce technical consistency, usability, and system performance.",
      "Supported internal IT resource management including recruitment coordination, training, and competency evaluation.",
    ],
    metrics: [
      { value: "40%", label: "Faster dev efficiency via UI standardization" },
      { value: "198", label: "Standardized Web & Android UI variants" },
    ],
  },
  {
    id: "freelance-motion",
    role: "Motion Graphic Designer & Video Editor",
    organization: "Freelance & Independent Studio",
    organizationSub: "RayquazaMV · VGen & X/Twitter",
    location: "Yogyakarta, Indonesia · Global Clients",
    period: "June 2021 — Present",
    type: "Freelance",
    summary:
      "Directing and animating music videos, kinetic typography, and debut teasers for international VTubers, vocalists, and entertainment agencies.",
    highlights: [
      "Produced 50+ motion graphics pieces, animated music videos, lyric videos, and promotional teasers for international clients, accumulating over 10M+ total views.",
      "Collaborated with major VTuber agency Hololive across Japan (JP), English (EN), and Indonesia (ID) branches—including Tokino Sora, AZKi, Moona Hoshinova, and Usada Pekora covers.",
      "Maintained a verified 5.0-star rating across 92 client reviews on VGen with structured revision and preview milestones.",
    ],
    metrics: [
      { value: "50+", label: "Music videos & motion works" },
      { value: "10M+", label: "Cumulative audience views" },
      { value: "5.0★", label: "VGen rating (92 reviews)" },
    ],
  },
];

export const EDUCATION = {
  institution: "Universitas Gadjah Mada (UGM)",
  degree: "Bachelor of Engineering in Information Technology",
  location: "Yogyakarta, Indonesia",
  period: "August 2019 — November 2023",
  gpa: "3.52 / 4.00",
  honor: "Cum Laude · Graduated with Honor",
  thesis:
    "Designing a User Interface Prototype Based on User-centered Design to Enhance User Experience in a Human Head Anatomy Learning Application",
  thesisBehanceUrl:
    "https://www.behance.net/gallery/184068169/Head-Anatomy-Learning-Application-User-Interface",
  coursework: [
    "Software Architecture",
    "Software Development",
    "Human-Computer Interaction",
    "User Experience",
    "Web Development",
    "Database",
    "Data Structure & Algorithm",
    "Artificial Intelligence",
    "Basic Programming",
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "Online TOEFL", issuer: "EnglishVit", year: "2024", detail: "Score: 570" },
  { title: "TOEFL Prediction", issuer: "P2B UGM", year: "2023", detail: "Score: 552" },
  { title: "User Experience Design", issuer: "MySkill", year: "2023" },
  { title: "Figma for UI/UX Design", issuer: "MySkill", year: "2023" },
  { title: "HTML & CSS", issuer: "Progate", year: "2021" },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    role: "Division Coordinator",
    organization: "Community Service Program (KKN-PPM UGM 2022)",
    period: "June 2022 — August 2022",
    summary:
      "Led the design and documentation team, managed production timelines, and created visual documentation assets.",
  },
  {
    role: "Entrepreneur Division Staff",
    organization: "DTETI Student Organization",
    period: "January 2020 — December 2021",
    summary:
      "Contributed to product design, sales, and business development initiatives; organized 'Bincang-Bincang Bisnis 2021'.",
  },
  {
    role: "Video Editor & Vice Coordinator",
    organization: "Technocorner 2020 & 2021",
    period: "November 2019 — June 2021",
    summary:
      "Directed event video production, content planning, motion graphics, and event documentation.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "management",
    index: "01",
    label: "Management & Analysis",
    description: "End-to-end delivery discipline across enterprise software lifecycles.",
    items: [
      "Project Management",
      "SDLC",
      "Requirement Analysis",
      "Team Coordination",
      "Project Planning",
    ],
  },
  {
    id: "technical",
    index: "02",
    label: "Technical & Design Craft",
    description: "System modeling, interface architecture, and front-end engineering fluency.",
    items: [
      "Motion & UI/UX Design",
      "UML Diagram",
      "ERD",
      "SQL",
      "Front-end Development",
      "HTML",
      "CSS",
      "Git",
    ],
  },
  {
    id: "software",
    index: "03",
    label: "Software & Production Suite",
    description: "Daily tools powering system specs, interface prototypes, and frame-by-frame animation.",
    items: [
      "Figma",
      "Notion",
      "Penpot",
      "DBeaver",
      "Adobe After Effects",
      "Adobe Photoshop",
      "Sony Vegas Pro",
      "Visual Studio Code",
      "Canva",
      "Microsoft Word",
      "Microsoft Excel",
      "Microsoft PowerPoint",
    ],
  },
  {
    id: "languages",
    index: "04",
    label: "Languages",
    description: "Working fluently across local enterprise teams and international creative commissions.",
    items: ["Indonesian (Native)", "English (Intermediate)"],
  },
];
