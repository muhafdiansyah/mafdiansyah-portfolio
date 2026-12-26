import React from "react";
import {
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Kanban,
  Layers,
  ListChecks,
  Network,
  Palette,
  RefreshCw,
  Share2,
  Users,
  Workflow,
} from "lucide-react";

interface ToolIconProps {
  name: string;
  className?: string;
}

/**
 * Recognizable mini brand badges & icons for every verified software, tool,
 * and technical skill listed in the CV.
 */
export function ToolBadgeIcon({ name, className = "w-4 h-4" }: ToolIconProps) {
  switch (name) {
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 1 1 0-6.5Z" fill="#F24E1E" />
          <path d="M12 2h3.5a3.25 3.25 0 1 1 0 6.5H12V2Z" fill="#FF7262" />
          <path d="M12 11.75A3.25 3.25 0 1 1 15.25 15 3.25 3.25 0 0 1 12 11.75Z" fill="#1ABCFE" />
          <path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 1 1 0-6.5Z" fill="#A259FF" />
          <path d="M8.5 15H12v3.25a3.25 3.25 0 1 1-3.5-3.25Z" fill="#0ACF83" />
        </svg>
      );

    case "Notion":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#F4F1EA" />
          <path
            d="M8.2 16.8V7.4h1.9l4.4 6.2V7.4h1.7v9.4h-1.8l-4.5-6.3v6.3H8.2Z"
            fill="#0A0A0C"
          />
        </svg>
      );

    case "Penpot":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#1F2429" stroke="#31EFB8" strokeWidth="1.5" />
          <path d="M12 6 7 10.5V17.5h10V10.5L12 6Z" stroke="#31EFB8" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 6v11.5M7 10.5h10" stroke="#31EFB8" strokeWidth="1.3" strokeOpacity="0.65" />
        </svg>
      );

    case "DBeaver":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#372923" stroke="#A67C52" strokeWidth="1.4" />
          <ellipse cx="12" cy="8.5" rx="5.2" ry="2.2" stroke="#E5C199" strokeWidth="1.5" />
          <path d="M6.8 8.5v7c0 1.2 2.3 2.2 5.2 2.2s5.2-1 5.2-2.2v-7" stroke="#E5C199" strokeWidth="1.5" />
          <path d="M6.8 12c0 1.2 2.3 2.2 5.2 2.2s5.2-1 5.2-2.2" stroke="#E5C199" strokeWidth="1.2" strokeOpacity="0.7" />
        </svg>
      );

    case "Adobe After Effects":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#00005B" stroke="#9999FF" strokeWidth="1.3" />
          <text x="12" y="15.5" textAnchor="middle" fill="#9999FF" fontSize="9.5" fontWeight="700" fontFamily="system-ui, sans-serif">
            Ae
          </text>
        </svg>
      );

    case "Adobe Photoshop":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#001E36" stroke="#31A8FF" strokeWidth="1.3" />
          <text x="12" y="15.5" textAnchor="middle" fill="#31A8FF" fontSize="9.5" fontWeight="700" fontFamily="system-ui, sans-serif">
            Ps
          </text>
        </svg>
      );

    case "Sony Vegas Pro":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0D223A" stroke="#38BDF8" strokeWidth="1.3" />
          <path d="M7.5 7.5 12 16.8l4.5-9.3" stroke="#38BDF8" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "Visual Studio Code":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M16.8 3.2 21 5.2v13.6l-4.2 2-8.8-7.8 8.8-9.8Z" fill="#007ACC" />
          <path d="M4.2 8.2 16.8 18.8V5.2L4.2 15.8l-1.7-1.4V9.6l1.7-1.4Z" fill="#38BDF8" />
        </svg>
      );

    case "Canva":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="url(#canvaGrad)" />
          <defs>
            <linearGradient id="canvaGrad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00C4CC" />
              <stop offset="1" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <text x="12" y="15.8" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontStyle="italic" fontFamily="Georgia, serif">
            C
          </text>
        </svg>
      );

    case "Microsoft Word":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#185ABD" />
          <text x="12" y="15.6" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="system-ui, sans-serif">
            W
          </text>
        </svg>
      );

    case "Microsoft Excel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#107C41" />
          <text x="12" y="15.6" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="system-ui, sans-serif">
            X
          </text>
        </svg>
      );

    case "Microsoft PowerPoint":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#C43E1C" />
          <text x="12" y="15.6" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="system-ui, sans-serif">
            P
          </text>
        </svg>
      );

    case "HTML":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" fill="#E34F26" />
          <path d="M8.5 8h7l-.3 2.5H11l.2 2h3.8l-.5 4.2-2.5.8-2.5-.8-.2-2h2l.1.8 1.6.4 1.6-.4.2-1.8H8.9L8.5 8Z" fill="#FFF" />
        </svg>
      );

    case "CSS":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" fill="#1572B6" />
          <path d="M8.2 8h7.6l-.3 2.3H12l-.1 1.7h3.4l-.4 4.4-2.9.9-2.9-.9-.2-2.1h2l.1.9 1 .3 1-.3.1-1.6H8.8l-.6-5.6Z" fill="#FFF" />
        </svg>
      );

    case "Git":
      return <GitBranch className={`${className} text-[#F05032]`} />;
    case "SQL":
      return <Database className={`${className} text-[#7CE0F3]`} />;
    case "Front-end Development":
      return <FileCode2 className={`${className} text-[#62C5D8]`} />;
    case "Motion & UI/UX Design":
      return <Palette className={`${className} text-[#FF856B]`} />;
    case "UML Diagram":
      return <Workflow className={`${className} text-[#FAD68F]`} />;
    case "ERD":
      return <Network className={`${className} text-violet-300`} />;
    case "Project Management":
      return <Kanban className={`${className} text-[#7CE0F3]`} />;
    case "SDLC":
      return <RefreshCw className={`${className} text-emerald-300`} />;
    case "Requirement Analysis":
      return <ListChecks className={`${className} text-[#FAD68F]`} />;
    case "Team Coordination":
      return <Users className={`${className} text-[#FF856B]`} />;
    case "Project Planning":
      return <Layers className={`${className} text-violet-300`} />;
    case "Indonesian (Native)":
    case "English (Intermediate)":
      return <Globe className={`${className} text-emerald-300`} />;
    default:
      return <Code2 className={`${className} text-[#A19C92]`} />;
  }
}

export { Share2 };
