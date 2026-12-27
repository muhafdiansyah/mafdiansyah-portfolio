/**
 * SYSTEM ANALYSIS & PROJECT MANAGEMENT CASE STUDIES
 * Source of truth: Uploaded IT Project Recap DOCX & Personal CV (QUICK Traktor).
 *
 * VISUAL PLACEHOLDER ARCHITECTURE:
 * Every project has 3 visual slots (`Primary Visual`, `Supporting Visual 01`, `Supporting Visual 02`).
 * They render as a compact 3-column thumbnail grid and open in a full-screen lightbox when clicked.
 * To replace any placeholder with a real screenshot later, set `imageSrc: "/images/it/your-file.png"`.
 */

export type PlaceholderDiagramKind =
  | "design-system-matrix"
  | "component-tokens"
  | "guideline-doc"
  | "erp-overview"
  | "responsive-views"
  | "auth-notifications"
  | "mobile-modules"
  | "mobile-screens"
  | "device-session-flow"
  | "ticket-dashboard"
  | "erd-workflow"
  | "sla-metrics"
  | "ai-pipeline"
  | "html-template-grid"
  | "qa-evaluation"
  | "lhk-workflow"
  | "approval-pdf-flow"
  | "efficiency-comparison"
  | "kaizen-sitemap"
  | "idea-submission-wireframe"
  | "screen-inventory";

export interface ITPlaceholderSlot {
  slot: "Primary Visual" | "Supporting Visual 01" | "Supporting Visual 02";
  label: string;
  caption: string;
  diagramKind: PlaceholderDiagramKind;
  /** PLACEHOLDER ASSET OVERRIDE: set a public image path when ready */
  imageSrc?: string;
}

export interface ITProjectMetric {
  value: string;
  label: string;
  accent: "cyan" | "ember" | "gold" | "emerald" | "violet";
}

export interface ITProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  organization: string;
  domain: string;
  role: string;
  teamComposition?: string;
  overview: string;
  businessContext: string;
  responsibilities: string[];
  deliverables: string[];
  impactMetrics: ITProjectMetric[];
  tags: string[];
  placeholders: [ITPlaceholderSlot, ITPlaceholderSlot, ITPlaceholderSlot];
}

export const IT_CORE_RESPONSIBILITIES = [
  "Support and **standardize workflows** inside the ICT unit for the **internal developer team**.",
  "Make sure agreed **UI/UX and coding standards** are actually followed in day-to-day projects.",
  "Help keep **team capacity and technical competency** ready for upcoming work.",
];

export const IT_PROJECTS: ITProjectCaseStudy[] = [
  {
    slug: "ui-design-system-standardization",
    index: "01",
    title: "UI Design System & UI Programming Standardization",
    shortTitle: "UI Design System",
    organization: "QUICK Traktor · Internal ICT Unit",
    domain: "Design Systems & Front-End Standards",
    role: "Project Manager · UI/UX Designer",
    teamComposition: "1 UI/UX Designer · 2 Web Programmers · 1 Android Programmer",
    overview:
      "Built a **shared UI/UX design system** and **reusable UI code components** so Web and Android teams stop rebuilding the same screens from scratch.",
    businessContext:
      "Internal **Web and Android developers** needed **consistent UI templates** and ready-to-use component code to speed up builds and keep internal apps looking familiar.",
    responsibilities: [
      "Identified which **UI components** Web and Android projects needed most.",
      "Planned the **development timeline** and tracked component milestones.",
      "Designed **standard UI/UX components** and documentation guidelines.",
      "Reviewed built components with developers to make sure they **matched the spec**.",
    ],
    deliverables: [
      "**130+ Web UI component variants** (inputs, tables, cards, buttons, alerts, banners, etc.).",
      "**70 Android UI component variants** aligned with the Web design language.",
      "**UI/UX standardization guidelines** and usage documentation.",
      "**Up to 40% faster** application development.",
    ],
    impactMetrics: [
      { value: "130+", label: "Web UI Variants", accent: "cyan" },
      { value: "70+", label: "Android UI Variants", accent: "violet" },
      { value: "Up to 40%", label: "Faster App Development", accent: "emerald" },
    ],
    tags: ["Design System", "Project Management", "UI Guidelines", "Web & Android"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "Component Library Overview",
        caption: "Placeholder for master Web & Android UI component library visual.",
        diagramKind: "design-system-matrix",
      },
      {
        slot: "Supporting Visual 01",
        label: "Component States & Variants",
        caption: "Placeholder for inputs, tables, cards, alerts, and button state matrix.",
        diagramKind: "component-tokens",
      },
      {
        slot: "Supporting Visual 02",
        label: "UI/UX Guideline Documentation",
        caption: "Placeholder for standardization handbook and developer handoff guide.",
        diagramKind: "guideline-doc",
      },
    ],
  },
  {
    slug: "quantums",
    index: "02",
    title: "QUANTUMS",
    shortTitle: "QUANTUMS ERP",
    organization: "QUICK Traktor · Enterprise Operations",
    domain: "Enterprise Web ERP Rebranding",
    role: "System Analyst · Project Manager · UI/UX Designer",
    teamComposition: "1 UI/UX Designer · 2 Web Programmers",
    overview:
      "**Rebranded and modernized** the company's **integrated web operational system**, adding mobile-responsive layouts, new features, and ongoing fixes.",
    businessContext:
      "Used daily by **160+ internal staff**, the ERP needed a cleaner visual identity, **mobile-compatible primary views**, **real-time notifications**, and steady bug cleanup.",
    responsibilities: [
      "Gathered **requirements** and scoped changes for the **rebranding and new features**.",
      "Planned the **project timeline**, priorities, and stakeholder reviews.",
      "Designed the **updated UI/UX** and **responsive layouts** for the core views.",
      "Tracked development progress and **tested completed features and fixes**.",
    ],
    deliverables: [
      "Rebranded system used by **160+ staff** with **1,200+ average monthly accesses**.",
      "**5 new features**: face login, profile, landing page, real-time notifications, and updates.",
      "Logo & **responsive UI refresh** across **4 main views** (login, landing, home, profile).",
      "**30+ system modifications** and **30+ bug/error fixes** completed.",
    ],
    impactMetrics: [
      { value: "160+", label: "Active Users", accent: "cyan" },
      { value: "1,200+", label: "Avg. Monthly Accesses", accent: "gold" },
      { value: "60+", label: "Mods & Bug Fixes", accent: "emerald" },
    ],
    tags: ["Web ERP", "System Analysis", "Rebranding", "Responsive UI"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "QUANTUMS Rebranded Portal",
        caption: "Placeholder for main QUANTUMS web ERP showcase.",
        diagramKind: "erp-overview",
      },
      {
        slot: "Supporting Visual 01",
        label: "4 Core Responsive Views",
        caption: "Placeholder for Login, Landing, Home, and Profile responsive screens.",
        diagramKind: "responsive-views",
      },
      {
        slot: "Supporting Visual 02",
        label: "Face Login & Real-Time Alerts",
        caption: "Placeholder for authentication and notification flow diagram.",
        diagramKind: "auth-notifications",
      },
    ],
  },
  {
    slug: "quantums-mobile",
    index: "03",
    title: "QUANTUMS Mobile",
    shortTitle: "QUANTUMS Mobile",
    organization: "QUICK Traktor · Enterprise Mobility",
    domain: "Android Operational App",
    role: "System Analyst · Project Manager · UI/UX Designer",
    teamComposition: "1 UI/UX Designer · 2 Android Programmers",
    overview:
      "Built the **Android version** of the company's integrated operational system around **7 reusable core modules** and clean mobile navigation.",
    businessContext:
      "Bringing company operations to **Android** required solid shared foundations for **login, device registration, sessions, notifications**, and internal app updates.",
    responsibilities: [
      "Analyzed **functional requirements** for the mobile app and **shared Android libraries**.",
      "Set **project timelines** and coordinated milestones with Android developers.",
      "Designed **mobile UI/UX screens** and user flows for login, home, and profile.",
      "Monitored engineering progress and **tested builds before release**.",
    ],
    deliverables: [
      "**7 Android modules/libraries**: auth, authorization, device registration, session, notifications, app update, and internal app store.",
      "**3 main mobile screens**: Login, Home, and Profile.",
      "**4 system modification orders** and **2 bug/error fixes** completed.",
    ],
    impactMetrics: [
      { value: "7", label: "Android Core Modules", accent: "cyan" },
      { value: "3", label: "Main Mobile Views", accent: "violet" },
      { value: "6", label: "Mods & Bug Fixes", accent: "emerald" },
    ],
    tags: ["Android ERP", "Mobile Architecture", "UI/UX Flow", "Project Management"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "Mobile App Main Screens",
        caption: "Placeholder for QUANTUMS Mobile Login, Home, and Profile screens.",
        diagramKind: "mobile-screens",
      },
      {
        slot: "Supporting Visual 01",
        label: "7-Module Android Library Map",
        caption: "Placeholder for shared auth, session, device reg, and app store modules.",
        diagramKind: "mobile-modules",
      },
      {
        slot: "Supporting Visual 02",
        label: "Device Registration & Session Flow",
        caption: "Placeholder for mobile authentication and session sequence flow.",
        diagramKind: "device-session-flow",
      },
    ],
  },
  {
    slug: "ict-support-center",
    index: "04",
    title: "ICT Support Center",
    shortTitle: "ICT Support Center",
    organization: "QUICK Traktor · Internal ICT Operations",
    domain: "IT Order Management System",
    role: "System Analyst · Project Manager · Technical & UI/UX Designer",
    teamComposition: "3 Web Programmers",
    overview:
      "Maintained and expanded the **internal ICT order administration system** with **better dashboards**, clearer flows, and faster troubleshooting.",
    businessContext:
      "ICT teams rely on this platform to handle **work orders**, watch **work-in-progress loads**, track rejected tickets, and enforce **standard turnaround times**.",
    responsibilities: [
      "Analyzed **operational requests** and defined functional system changes.",
      "Created **UI/UX mockups, system flowcharts, and ERDs** whenever needed.",
      "**Troubleshot day-to-day system issues** directly with web programmers.",
      "Oversaw implementation and **tested finished feature and fix orders**.",
    ],
    deliverables: [
      "**4 new feature orders**: evaluation feature, reject dashboard, project WIP dashboard, and standard order time settings.",
      "**20 system modification orders** improving workflows and usability.",
      "**10+ bug and error fix orders** resolved.",
    ],
    impactMetrics: [
      { value: "4", label: "New Features", accent: "cyan" },
      { value: "20+", label: "Workflow Modifications", accent: "gold" },
      { value: "10+", label: "Bug & Error Fixes", accent: "ember" },
    ],
    tags: ["System Analysis", "ERD & Flowchart", "Order Management", "Dashboards"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "WIP & Reject Dashboard",
        caption: "Placeholder for ICT Support Center monitoring dashboard.",
        diagramKind: "ticket-dashboard",
      },
      {
        slot: "Supporting Visual 01",
        label: "Flowchart & ERD Diagram",
        caption: "Placeholder for ICT order workflow and entity relationship schematic.",
        diagramKind: "erd-workflow",
      },
      {
        slot: "Supporting Visual 02",
        label: "Order Time & Evaluation Setup",
        caption: "Placeholder for standard order time settings and ticket evaluation.",
        diagramKind: "sla-metrics",
      },
    ],
  },
  {
    slug: "ai-coding-system",
    index: "05",
    title: "AI Coding System",
    shortTitle: "AI Coding System",
    organization: "QUICK Traktor · Engineering Enablement",
    domain: "AI-Driven Front-End Standardization",
    role: "Front-end Standardization Lead",
    overview:
      "Defined **UI standards** and **reusable HTML templates** for an **AI-assisted UI generation workflow** so generated interfaces stay clean and maintainable.",
    businessContext:
      "AI-generated screens needed **strict component guidelines** and **consistent HTML templates** to match our design system and remain practical for developers to maintain.",
    responsibilities: [
      "Led **front-end standardization** for the AI-driven UI generation system.",
      "Defined **reusable UI components** and **HTML base templates**.",
      "Evaluated AI-generated outputs for **consistency, usability, and design-system fit**.",
      "Coordinated with developers to make **generated interfaces more reliable**.",
    ],
    deliverables: [
      "**UI standards**, reusable component specs, and **baseline HTML templates** for AI generation.",
      "**Output review criteria** checking usability and design-system alignment.",
      "More **consistent, easier-to-maintain** AI-generated front-end code.",
    ],
    impactMetrics: [
      { value: "UI Specs", label: "AI Guardrails", accent: "cyan" },
      { value: "HTML Base", label: "Reusable Templates", accent: "violet" },
      { value: "Design QA", label: "Consistency Checks", accent: "emerald" },
    ],
    tags: ["AI UI Generation", "Front-End Standards", "HTML Templates", "QA Review"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "AI UI Standardization Pipeline",
        caption: "Placeholder for AI generation-to-standard-UI workflow.",
        diagramKind: "ai-pipeline",
      },
      {
        slot: "Supporting Visual 01",
        label: "Reusable HTML Templates",
        caption: "Placeholder for standardized component markup and layouts.",
        diagramKind: "html-template-grid",
      },
      {
        slot: "Supporting Visual 02",
        label: "Output Consistency Review",
        caption: "Placeholder for design-system compliance checklist.",
        diagramKind: "qa-evaluation",
      },
    ],
  },
  {
    slug: "insentif-report-lhk-programmer",
    index: "06",
    title: "Insentif Report (LHK) Programmer",
    shortTitle: "Insentif Report (LHK)",
    organization: "QUICK Traktor · Internal ICT Unit",
    domain: "Performance Reporting Platform",
    role: "System Analyst · Project Manager · UI/UX Designer",
    teamComposition: "1 Web Programmer",
    overview:
      "Rebuilt the **daily work report (LHK) incentive platform** for ICT programmers, simplifying the UI and **cutting estimated task time nearly in half**.",
    businessContext:
      "Programmers needed a simpler way to **log LHK reports**, **route approvals**, **generate PDFs**, and receive status updates without repetitive manual steps.",
    responsibilities: [
      "Mapped **programmer reporting pain points** and defined system requirements.",
      "Created the **development timeline** and coordinated with the web programmer.",
      "Redesigned the interface and streamlined the **input-to-approval workflow**.",
      "Supervised implementation and **tested all features end to end**.",
    ],
    deliverables: [
      "Full UI and workflow overhaul **cutting estimated task completion time by up to 50%**.",
      "**4 core features**: LHK input, approval mechanism, PDF generation, and notifications.",
    ],
    impactMetrics: [
      { value: "Up to 50%", label: "Faster Task Completion", accent: "emerald" },
      { value: "4", label: "Core Features Built", accent: "cyan" },
      { value: "Auto PDF", label: "Approval & Export Flow", accent: "gold" },
    ],
    tags: ["Workflow Redesign", "System Analysis", "Approval Flow", "PDF Export"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "Redesigned LHK Workspace",
        caption: "Placeholder for primary LHK Programmer reporting screen.",
        diagramKind: "lhk-workflow",
      },
      {
        slot: "Supporting Visual 01",
        label: "Input → Approval → PDF Flow",
        caption: "Placeholder for approval routing, alerts, and PDF generation flow.",
        diagramKind: "approval-pdf-flow",
      },
      {
        slot: "Supporting Visual 02",
        label: "Workflow Time Reduction",
        caption: "Placeholder for streamlined process comparison (~50% faster).",
        diagramKind: "efficiency-comparison",
      },
    ],
  },
  {
    slug: "kaizen-idea-reporting",
    index: "07",
    title: "Kaizen",
    shortTitle: "Kaizen Reporting",
    organization: "QUICK Traktor · Continuous Improvement",
    domain: "Staff Improvement Idea Platform",
    role: "System Analyst · Project Manager · UI/UX Designer",
    teamComposition: "1 Web Programmer",
    overview:
      "Designed a dedicated **Kaizen idea reporting system** so company staff can easily **submit and track continuous-improvement suggestions**.",
    businessContext:
      "Company staff needed a straightforward digital space to **log Kaizen improvement ideas** with a clean structure across **menus and submission screens**.",
    responsibilities: [
      "Analyzed **functional requirements** for staff Kaizen idea reporting.",
      "Built the **project development timeline**.",
      "Designed the **full UI/UX structure** across menus and pages.",
    ],
    deliverables: [
      "Complete **system UI/UX design** covering **2 main menus and 10+ page screens**.",
    ],
    impactMetrics: [
      { value: "2 Menus", label: "Core Navigation Areas", accent: "cyan" },
      { value: "10+", label: "Designed Page Screens", accent: "violet" },
      { value: "Staff-Wide", label: "Kaizen Scope", accent: "gold" },
    ],
    tags: ["Information Architecture", "System Design", "UI/UX Blueprint", "Kaizen"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "Kaizen Structure Overview",
        caption: "Placeholder for 2-menu Kaizen platform navigation map.",
        diagramKind: "kaizen-sitemap",
      },
      {
        slot: "Supporting Visual 01",
        label: "Idea Submission Wireframe",
        caption: "Placeholder for staff Kaizen submission form blueprint.",
        diagramKind: "idea-submission-wireframe",
      },
      {
        slot: "Supporting Visual 02",
        label: "11-Screen Page Inventory",
        caption: "Placeholder for overview of all 11 designed page screens.",
        diagramKind: "screen-inventory",
      },
    ],
  },
];
