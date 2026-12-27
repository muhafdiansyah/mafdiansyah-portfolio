export interface MetricHighlight {
  value: string;
  label: string;
  accent: "cyan" | "ember" | "gold" | "emerald" | "violet";
  icon:
    | "zap"
    | "layers"
    | "check"
    | "wrench"
    | "smartphone"
    | "shield"
    | "film"
    | "eye"
    | "star"
    | "globe"
    | "clock";
}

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
  metrics: MetricHighlight[];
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
  icon: "briefcase" | "code" | "sliders" | "globe";
  accent: "cyan" | "ember" | "gold" | "emerald";
  description: string;
  items: string[];
}

export const PROFILE = {
  name: "Muhammad Afdiansyah",
  shortName: "Afdiansyah",
  creativeAlias: "RayquazaMV",
  location: "Yogyakarta, Indonesia",
  /**
   * Profile portrait stored in `public/images/profile.webp`.
   */
  avatarSrc: "/images/profile.webp" as string | undefined,
  intro:
    "I'm an **Information Technology graduate from Universitas Gadjah Mada**. As a **System Analyst and IT Project Manager**, I help teams turn day-to-day business needs into reliable **web and mobile software**. Alongside that, I work as a freelance **Motion Designer and Video Editor (RayquazaMV)** for creators around the world, with **UI/UX design** connecting both sides.",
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
    period: "July 2024 – Present",
    type: "Full-Time",
    summary:
      "Managing internal **web and Android application** projects from **early requirement analysis** through **testing and rollout**, while building **shared UI standards** for the ICT development team.",
    highlights: [
      "Wrote **system requirements** covering problem framing, **UI/UX specs**, access control rules, process flows, **use case diagrams, flowcharts, ERDs**, and user manuals.",
      "Led designers and web/Android programmers in building a **shared UI design system** and front-end component standard, cutting app development time by **up to 40%**.",
      "Coordinated **designers, programmers, testers, and internal stakeholders** to keep project scope, priorities, and schedules on track.",
      "Worked closely with testers to set practical **QC standards** around **consistency, usability, and performance**.",
      "Assisted with internal IT team support including **recruitment coordination**, **onboarding training**, and **competency evaluation**.",
    ],
    metrics: [
      {
        value: "Up to 40%",
        label: "Faster app development",
        accent: "cyan",
        icon: "zap",
      },
      {
        value: "200+",
        label: "Web & Android UI variants",
        accent: "violet",
        icon: "layers",
      },
      {
        value: "10+",
        label: "New features shipped",
        accent: "emerald",
        icon: "check",
      },
      {
        value: "50+",
        label: "System modifications done",
        accent: "gold",
        icon: "wrench",
      },
      {
        value: "50+",
        label: "Bugs & errors fixed",
        accent: "ember",
        icon: "shield",
      },
    ],
  },
  {
    id: "freelance-motion",
    role: "Motion Graphic Designer & Video Editor",
    organization: "Freelance · RayquazaMV",
    organizationSub: "VGen & X (Twitter)",
    location: "Yogyakarta, Indonesia · Remote Worldwide",
    period: "June 2021 – Present",
    type: "Freelance",
    summary:
      "Creating **animated music videos, lyric videos, debut teasers, and motion graphics** for **singers, independent creators, and VTuber agencies** around the world.",
    highlights: [
      "Produced **50+ music videos, lyric animations, and motion graphics** pieces for international clients, reaching more than **10M+ combined views**.",
      "Worked with **independent creators, vocalists, and entertainment agencies** including **Hololive** across multiple branches.",
      "Rated **5.0 stars across 100+ VGen reviews** through clear communication, **progress previews**, and reliable turnaround.",
    ],
    metrics: [
      {
        value: "50+",
        label: "Music videos & motion works",
        accent: "ember",
        icon: "film",
      },
      {
        value: "10M+",
        label: "Total views worldwide",
        accent: "gold",
        icon: "eye",
      },
      {
        value: "5.0★",
        label: "100+ VGen reviews",
        accent: "emerald",
        icon: "star",
      },
      {
        value: "Global",
        label: "Indie & agency clients",
        accent: "cyan",
        icon: "globe",
      },
      {
        value: "5+ Years",
        label: "With creative software",
        accent: "violet",
        icon: "clock",
      },
    ],
  },
];

export const EDUCATION = {
  institution: "Universitas Gadjah Mada (UGM)",
  degree: "Bachelor of Engineering in Information Technology",
  location: "Yogyakarta, Indonesia",
  enrolled: "August 2019",
  graduated: "November 2023",
  period: "August 2019 – November 2023",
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
    period: "June 2022 – August 2022",
    summary:
      "Led the **design and documentation team**, managed **production timelines**, and documented program activities.",
  },
  {
    role: "Entrepreneur Division Staff",
    organization: "DTETI Student Organization",
    period: "January 2020 – December 2021",
    summary:
      "Helped with **product design, sales, and business development**; co-organized **'Bincang-Bincang Bisnis 2021'**.",
  },
  {
    role: "Video Editor & Vice Coordinator",
    organization: "Technocorner 2020 & 2021",
    period: "November 2019 – June 2021",
    summary:
      "Led **event video production**, content planning, **motion graphics**, and event documentation.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "management",
    index: "01",
    label: "Management & Analysis",
    icon: "briefcase",
    accent: "cyan",
    description: "Keeping **software projects** clear, scoped, and moving smoothly from **idea to release**.",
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
    icon: "code",
    accent: "ember",
    description: "Modeling **data and workflows**, **designing interfaces**, and working comfortably in code.",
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
    icon: "sliders",
    accent: "gold",
    description: "The tools I open every day for **documentation, UI prototypes, and video production**.",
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
    icon: "globe",
    accent: "emerald",
    description: "Communicating with **local enterprise teams** and **international freelance clients**.",
    items: ["Indonesian (Native)", "English (Intermediate)"],
  },
];
