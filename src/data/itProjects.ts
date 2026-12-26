/**
 * IT SYSTEM ANALYSIS & PROJECT MANAGEMENT CASE STUDIES
 * Source of truth: Uploaded IT Project Recap DOCX & Personal CV (QUICK Traktor).
 *
 * IMPORTANT — VISUAL PLACEHOLDER ARCHITECTURE:
 * Every project has EXACTLY THREE visual placeholder slots (`primary`, `supporting01`, `supporting02`).
 * These render intentional editorial schematic/wireframe placeholder compositions rather than
 * fabricated screenshots. To swap any slot with a real approved screenshot later, simply set
 * `imageSrc: "/images/it/your-file.png"` on that slot.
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
  /** Slot identifier: primary visual, supporting visual 01, or supporting visual 02 */
  slot: "Primary Visual" | "Supporting Visual 01" | "Supporting Visual 02";
  /** Placeholder visual title */
  label: string;
  /** Brief description of what real visual belongs in this slot */
  caption: string;
  /** Schematic SVG blueprint variant rendered while imageSrc is not yet supplied */
  diagramKind: PlaceholderDiagramKind;
  /**
   * PLACEHOLDER ASSET OVERRIDE:
   * Leave undefined to display the intentional blueprint placeholder.
   * Set to a public path (e.g. "/images/it/quantums-primary.png") to display a real image.
   */
  imageSrc?: string;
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
  objectives: string[];
  responsibilities: string[];
  deliverables: string[];
  impactMetrics: { value: string; label: string }[];
  tags: string[];
  /** Exactly 3 visual placeholder slots per project */
  placeholders: [ITPlaceholderSlot, ITPlaceholderSlot, ITPlaceholderSlot];
}

export const IT_CORE_RESPONSIBILITIES = [
  "Serving as an internal support and standardization function for the ICT unit (supporting the ICT developer team).",
  "Ensuring established technical and UI/UX standards are implemented and followed consistently across software initiatives.",
  "Supporting team capability readiness and ensuring resource competency aligns with project needs.",
];

export const IT_PROJECTS: ITProjectCaseStudy[] = [
  {
    slug: "ui-design-system-standardization",
    index: "01",
    title: "UI Design System & UI Programming Standardization",
    shortTitle: "UI Design System",
    organization: "QUICK Traktor · Internal ICT Unit",
    domain: "Design Systems & Front-End Governance",
    role: "Project Manager · UI/UX Designer",
    teamComposition: "1 UI/UX Designer · 2 Web Programmers · 1 Android Programmer",
    overview:
      "Standardization initiative establishing a unified UI/UX design system and reusable front-end component codebase across both Web and Android application development.",
    businessContext:
      "Internal Web and Android engineering teams required shared interface templates and standardized UI code components to eliminate inconsistent patterns and accelerate recurring application builds.",
    objectives: [
      "Establish a single source of truth for Web and Android UI component design and code implementation.",
      "Document actionable UI/UX guidelines to enforce visual and behavioral consistency across ICT projects.",
      "Reduce repetitive front-end implementation overhead and improve overall development velocity.",
    ],
    responsibilities: [
      "Analyzed and identified standard UI component requirements across Web and Android platforms.",
      "Planned and managed the component development timeline and cross-functional milestones.",
      "Designed standardized UI/UX component libraries covering core interaction patterns.",
      "Supervised front-end implementation and evaluated delivered components against quality standards.",
    ],
    deliverables: [
      "132 standardized Web UI component variants (inputs, tables, cards, buttons, alerts, banners, and related patterns).",
      "66 standardized Android UI component variants built in parity with design specifications.",
      "Comprehensive UI/UX standardization documentation and implementation guidelines.",
    ],
    impactMetrics: [
      { value: "132", label: "Web UI Variants" },
      { value: "66", label: "Android UI Variants" },
      { value: "Up to 40%", label: "Faster App Development" },
    ],
    tags: ["Design System", "Project Management", "UI/UX Guidelines", "Web & Android"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "Component Architecture Overview",
        caption: "Placeholder slot for master Web & Android UI component library visual.",
        diagramKind: "design-system-matrix",
      },
      {
        slot: "Supporting Visual 01",
        label: "Token & Variant Specification",
        caption: "Placeholder slot for inputs, tables, cards, alerts, and button state matrices.",
        diagramKind: "component-tokens",
      },
      {
        slot: "Supporting Visual 02",
        label: "UI/UX Standardization Guideline",
        caption: "Placeholder slot for standardization handbook and developer handoff documentation.",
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
      "End-to-end rebranding and modernization of the company's integrated web-based operational ERP system, elevating usability, responsive accessibility, and core platform capabilities.",
    businessContext:
      "As a mission-critical integrated operational platform serving over 160 active company users, the web ERP needed cohesive visual modernization, mobile-responsive core views, new identity/notification capabilities, and systematic stabilization.",
    objectives: [
      "Rebrand and modernize core ERP interfaces with responsive, mobile-compatible layouts.",
      "Deliver key user-facing capabilities including facial login, profile management, landing experience, and real-time notifications.",
      "Execute structured system modifications and bug resolution while maintaining operational continuity.",
    ],
    responsibilities: [
      "Analyzed business needs and defined functional requirements for platform enhancements and rebranding.",
      "Created and managed the project development schedule, stakeholder discussions, and task prioritization.",
      "Directed UI/UX strategy, wireframing, and responsive interface modernization across primary views.",
      "Supervised implementation and performed testing verification across delivered features and fixes.",
    ],
    deliverables: [
      "Rebranded integrated web ERP serving 160+ users with 1,200+ average monthly accesses.",
      "5 new features delivered: face login, user profile, landing page, real-time notifications, and supporting enhancements.",
      "Logo and UI modernization across 4 primary responsive views (login, landing page, home, and profile).",
      "Completed 28 system modification cases and resolved 29 system bugs/errors.",
    ],
    impactMetrics: [
      { value: "160+", label: "Active Enterprise Users" },
      { value: "1,200+", label: "Avg. Monthly Accesses" },
      { value: "57", label: "Modifications & Fixes Shipped" },
    ],
    tags: ["Enterprise ERP", "System Analysis", "Rebranding", "Responsive Web"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "QUANTUMS Web Platform Overview",
        caption: "Placeholder slot for primary QUANTUMS ERP rebranded portal showcase.",
        diagramKind: "erp-overview",
      },
      {
        slot: "Supporting Visual 01",
        label: "4 Core Responsive Views",
        caption: "Placeholder slot for Login, Landing, Home, and Profile responsive screens.",
        diagramKind: "responsive-views",
      },
      {
        slot: "Supporting Visual 02",
        label: "Identity & Real-Time Notifications Flow",
        caption: "Placeholder slot for face login flow and real-time notification system diagram.",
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
    domain: "Android Enterprise Application",
    role: "System Analyst · Project Manager · UI/UX Designer",
    teamComposition: "1 UI/UX Designer · 2 Android Programmers",
    overview:
      "Development and architectural foundation of the company's mobile-based integrated operational ERP system for Android, built around reusable core modules and streamlined mobile navigation.",
    businessContext:
      "Extending integrated operational workflows to mobile required a reliable Android foundation covering secure device registration, authentication, session management, and internal app distribution.",
    objectives: [
      "Architect reusable core Android modules supporting authentication, authorization, sessions, and app updates.",
      "Design intuitive, scalable mobile interfaces and optimized user flows for primary operational entry screens.",
      "Coordinate Android engineering delivery and iterative stabilization orders.",
    ],
    responsibilities: [
      "Analyzed mobile system requirements and scoped modular Android library architecture.",
      "Established project timelines and coordinated milestones with Android developers and designers.",
      "Designed mobile UI/UX, wireframes, and user flows for primary application views.",
      "Monitored engineering execution and validated builds through testing prior to rollout.",
    ],
    deliverables: [
      "7 foundational Android modules/libraries: authentication, authorization, device registration, session management, notifications, app update, and internal app store.",
      "3 primary mobile interfaces: Login, Home, and Profile views.",
      "Completed 4 system modification orders and 2 bug/error resolution orders.",
    ],
    impactMetrics: [
      { value: "7", label: "Core Android Modules" },
      { value: "3", label: "Primary Mobile Views" },
      { value: "6", label: "Enhancement & Fix Orders" },
    ],
    tags: ["Android Mobile ERP", "System Architecture", "UI/UX Flow", "Project Management"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "Mobile ERP Interface Concept",
        caption: "Placeholder slot for primary QUANTUMS Mobile Android presentation.",
        diagramKind: "mobile-screens",
      },
      {
        slot: "Supporting Visual 01",
        label: "7-Module Android Library Map",
        caption: "Placeholder slot for Auth, Session, Device Reg, Notifications, and App Store modules.",
        diagramKind: "mobile-modules",
      },
      {
        slot: "Supporting Visual 02",
        label: "Device Registration & Session Flow",
        caption: "Placeholder slot for authentication and mobile lifecycle sequence diagram.",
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
    domain: "IT Service & Order Management System",
    role: "System Analyst · Project Manager · Technical & UI/UX Designer",
    teamComposition: "3 Web Programmers",
    overview:
      "Ongoing maintenance, workflow optimization, and functional evolution of the internal ICT order management and administration platform.",
    businessContext:
      "Internal ICT teams rely on the ICT Support Center to administer incoming requests, monitor work-in-progress workloads, track rejected tickets, and govern standard turnaround times.",
    objectives: [
      "Analyze operational bottlenecks and expand visibility through dedicated WIP and rejection dashboards.",
      "Standardize request turnaround tracking via configurable order time settings and evaluation workflows.",
      "Maintain platform reliability through structured modification delivery and timely bug troubleshooting.",
    ],
    responsibilities: [
      "Analyzed operational workflows and identified system enhancement requirements.",
      "Designed UI/UX screens, system flowcharts, and Entity-Relationship Diagrams (ERD) as needed.",
      "Diagnosed and troubleshot operational system issues alongside web developers.",
      "Supervised development cycles and executed testing verification on completed orders.",
    ],
    deliverables: [
      "4 new feature orders delivered: evaluation module, reject dashboard, project WIP dashboard, and standard order time settings.",
      "16 system modification orders covering process flow refinements and UX improvements.",
      "14 system bug and error resolution orders completed.",
    ],
    impactMetrics: [
      { value: "4", label: "New Feature Orders" },
      { value: "16", label: "Workflow Modifications" },
      { value: "14", label: "Bug/Error Fixes" },
    ],
    tags: ["System Analysis", "ERD & Flowchart", "Order Management", "Dashboard UX"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "WIP & Reject Dashboard Layout",
        caption: "Placeholder slot for ICT Support Center operational dashboard visual.",
        diagramKind: "ticket-dashboard",
      },
      {
        slot: "Supporting Visual 01",
        label: "System Flowchart & ERD Schematic",
        caption: "Placeholder slot for ICT order lifecycle flowchart and data entity diagram.",
        diagramKind: "erd-workflow",
      },
      {
        slot: "Supporting Visual 02",
        label: "Standard Order Time & Evaluation Spec",
        caption: "Placeholder slot for SLA configuration and ticket evaluation documentation.",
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
      "Front-end architecture and standardization leadership for an AI-driven user interface generation system, ensuring generated code stays consistent, usable, and maintainable.",
    businessContext:
      "To make AI-generated user interfaces viable for production internal software, outputs required strict guardrails, reusable component definitions, and structured HTML templates aligned with the company's design system.",
    objectives: [
      "Define clear UI standards and reusable HTML/component templates consumable by AI-driven front-end generation.",
      "Evaluate AI-generated interface outputs for usability, structural consistency, and design-system adherence.",
      "Align developers around reliable patterns to improve long-term maintainability of generated front-ends.",
    ],
    responsibilities: [
      "Led front-end standardization initiatives for the AI-driven UI generation pipeline.",
      "Defined reusable component specifications and baseline HTML templates for generation consistency.",
      "Reviewed and evaluated AI outputs against usability criteria and internal design system rules.",
      "Coordinated with developers to refine templates and strengthen output reliability.",
    ],
    deliverables: [
      "Standardized UI definitions, reusable front-end components, and HTML template library for AI generation.",
      "Structured evaluation rubric checking consistency, usability, and design-system compliance.",
      "Improved reliability and maintainability across AI-generated front-end interfaces.",
    ],
    impactMetrics: [
      { value: "UI Standards", label: "AI Guardrail Definitions" },
      { value: "HTML Templates", label: "Reusable Generation Base" },
      { value: "QA Rubric", label: "Design System Alignment" },
    ],
    tags: ["AI UI Generation", "Front-End Standards", "HTML Templates", "Design QA"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "AI UI Standardization Pipeline",
        caption: "Placeholder slot for AI prompt-to-standard-UI workflow visualization.",
        diagramKind: "ai-pipeline",
      },
      {
        slot: "Supporting Visual 01",
        label: "Reusable HTML Template Blueprint",
        caption: "Placeholder slot for standardized component markup and layout templates.",
        diagramKind: "html-template-grid",
      },
      {
        slot: "Supporting Visual 02",
        label: "Output Consistency Evaluation Matrix",
        caption: "Placeholder slot for design-system compliance review checklist.",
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
    domain: "Workflow & Performance Reporting System",
    role: "System Analyst · Project Manager · UI/UX Designer",
    teamComposition: "1 Web Programmer",
    overview:
      "End-to-end redesign and development of the LHK (Daily Work Report) incentive reporting system for ICT unit programmers, streamlining data entry, approval routing, and PDF reporting.",
    businessContext:
      "The legacy reporting process created friction in routine programmer reporting and review cycles. A complete overhaul of both UI and workflow mechanics was needed to speed up task completion and formalize approvals.",
    objectives: [
      "Redesign the end-to-end reporting workflow to dramatically cut task completion time.",
      "Deliver structured input, multi-step approval, automated PDF export, and notification capabilities.",
      "Ensure clean implementation and verification in close collaboration with the assigned web developer.",
    ],
    responsibilities: [
      "Analyzed programmer reporting pain points and identified functional system requirements.",
      "Drafted project timelines and managed delivery scope with the web developer.",
      "Designed the refreshed UI/UX and streamlined reporting/approval interaction flows.",
      "Oversaw implementation and validated all features through end-to-end testing.",
    ],
    deliverables: [
      "Comprehensive system overhaul featuring updated UI and streamlined workflow efficiency, estimating up to 50% faster task completion.",
      "4 core functional modules: structured LHK input, approval mechanism, automated PDF generation, and status notifications.",
    ],
    impactMetrics: [
      { value: "Up to 50%", label: "Est. Faster Task Completion" },
      { value: "4 Core", label: "End-to-End Modules" },
      { value: "PDF + Approval", label: "Automated Reporting Loop" },
    ],
    tags: ["Process Optimization", "System Analysis", "Approval Workflow", "PDF Reporting"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "Redesigned LHK Reporting Workspace",
        caption: "Placeholder slot for primary LHK Programmer reporting screen visual.",
        diagramKind: "lhk-workflow",
      },
      {
        slot: "Supporting Visual 01",
        label: "Input → Approval → PDF Flow",
        caption: "Placeholder slot for approval routing, notifications, and PDF export pipeline.",
        diagramKind: "approval-pdf-flow",
      },
      {
        slot: "Supporting Visual 02",
        label: "Workflow Efficiency Comparison",
        caption: "Placeholder slot for streamlined process flow reducing completion time by ~50%.",
        diagramKind: "efficiency-comparison",
      },
    ],
  },
  {
    slug: "kaizen-idea-reporting",
    index: "07",
    title: "Kaizen",
    shortTitle: "Kaizen Reporting",
    organization: "QUICK Traktor · Company-Wide Improvement",
    domain: "Continuous Improvement Idea Platform",
    role: "System Analyst · Project Manager · UI/UX Designer",
    teamComposition: "1 Web Programmer",
    overview:
      "System architecture and UI/UX design of a dedicated continuous-improvement (Kaizen) idea reporting platform enabling company staff to submit and track improvement initiatives.",
    businessContext:
      "Supporting a structured company-wide Kaizen culture required a dedicated, approachable digital channel where staff members could clearly document and track improvement proposals.",
    objectives: [
      "Define functional requirements and information architecture for staff Kaizen submissions.",
      "Plan development milestones and design a clear, accessible multi-screen interface.",
    ],
    responsibilities: [
      "Analyzed functional requirements for continuous-improvement idea reporting.",
      "Created the project development schedule and delivery roadmap.",
      "Designed the complete system UI/UX architecture across menus and functional screens.",
    ],
    deliverables: [
      "Complete system UI/UX blueprint for the new Kaizen reporting application covering 2 primary menus and 11 page screens.",
    ],
    impactMetrics: [
      { value: "2 Menus", label: "Core Navigation Pillars" },
      { value: "11 Screens", label: "Designed Page Interfaces" },
      { value: "Staff-Wide", label: "Continuous Improvement Scope" },
    ],
    tags: ["Information Architecture", "System Design", "UI/UX Blueprint", "Kaizen"],
    placeholders: [
      {
        slot: "Primary Visual",
        label: "Kaizen Platform Information Architecture",
        caption: "Placeholder slot for 2-menu Kaizen platform structure overview.",
        diagramKind: "kaizen-sitemap",
      },
      {
        slot: "Supporting Visual 01",
        label: "Staff Idea Submission Wireframe",
        caption: "Placeholder slot for Kaizen proposal form and tracking screen blueprint.",
        diagramKind: "idea-submission-wireframe",
      },
      {
        slot: "Supporting Visual 02",
        label: "11-Screen Interface Inventory",
        caption: "Placeholder slot for mapped multi-screen overview across all 11 designed pages.",
        diagramKind: "screen-inventory",
      },
    ],
  },
];
