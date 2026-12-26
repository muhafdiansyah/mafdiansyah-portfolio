/**
 * UI/UX DESIGN PORTFOLIO DATA
 * Source of truth: https://www.behance.net/mafdiansyah (7 verified published projects) + UGM Thesis from CV.
 * Zero fabricated projects or fabricated case-study claims.
 */

export interface UIUXProject {
  id: string;
  index: string;
  title: string;
  category: "Web & Dashboard" | "Mobile App";
  behanceUrl: string;
  /** Local cached cover downloaded from Behance CDN, with Behance original URL as fallback */
  imageSrc: string;
  fallbackImageSrc: string;
  tools: string[];
  tags: string[];
  contextNote?: string;
}

export const UIUX_PROJECTS: UIUXProject[] = [
  {
    id: "head-anatomy-learning-app",
    index: "01",
    title: "Head Anatomy Learning Application User Interface",
    category: "Mobile App",
    behanceUrl:
      "https://www.behance.net/gallery/184068169/Head-Anatomy-Learning-Application-User-Interface",
    imageSrc: "/images/uiux/head-anatomy.webp",
    fallbackImageSrc:
      "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/af554f184068169.Y3JvcCwxMTUwLDkwMCwyNSww.png",
    tools: ["Figma", "Adobe Photoshop"],
    tags: ["Mobile App", "Product Design", "UI/UX", "Education", "Anatomy"],
    contextNote:
      "Undergraduate Thesis Project (UGM) — User-Centered Design UI prototype crafted to enhance user experience in a human head anatomy learning application.",
  },
  {
    id: "finance-management-dashboard",
    index: "02",
    title: "Case Study : Finance Management Dashboard",
    category: "Web & Dashboard",
    behanceUrl:
      "https://www.behance.net/gallery/186287455/Case-Study-Finance-Management-Dashboard",
    imageSrc: "/images/uiux/finance-dashboard.webp",
    fallbackImageSrc:
      "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/a59122186287455.Y3JvcCwxMTUwLDkwMCwyNSww.jpg",
    tools: ["Figma", "Adobe Photoshop"],
    tags: ["Dashboard UI", "Product Design", "Finance UI", "Web UI"],
  },
  {
    id: "ikan-indo",
    index: "03",
    title: "Ikan Indo",
    category: "Web & Dashboard",
    behanceUrl: "https://www.behance.net/gallery/198318323/Ikan-Indo",
    imageSrc: "/images/uiux/ikan-indo.webp",
    fallbackImageSrc:
      "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/6e8ea4198318323.Y3JvcCwxMTUwLDkwMCwyNSww.png",
    tools: ["Figma"],
    tags: ["Dashboard Design", "Web Design", "UI/UX", "User Interface"],
  },
  {
    id: "carteasy-ecommerce-app",
    index: "04",
    title: "CartEasy (UI Design) - E-Commerce App",
    category: "Mobile App",
    behanceUrl:
      "https://www.behance.net/gallery/184410847/CartEasy-%28UI-Design%29-E-Commerce-App",
    imageSrc: "/images/uiux/carteasy.webp",
    fallbackImageSrc:
      "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/f256bb184410847.Y3JvcCwxMTUwLDkwMCwyNSww.png",
    tools: ["Figma", "Adobe Photoshop"],
    tags: ["Mobile App", "E-Commerce", "Marketplace", "UI Design"],
  },
  {
    id: "musive-music-streaming",
    index: "05",
    title: "Musive (UI Design) - Music Streaming Platform",
    category: "Mobile App",
    behanceUrl:
      "https://www.behance.net/gallery/184410767/Musive-%28UI-Design%29-Music-Streaming-Platform",
    imageSrc: "/images/uiux/musive.webp",
    fallbackImageSrc:
      "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/0617c8184410767.Y3JvcCwxMTUwLDkwMCwyNSww.png",
    tools: ["Figma", "Adobe Photoshop"],
    tags: ["Mobile App", "Music Streaming", "UI/UX", "UI Design"],
  },
  {
    id: "travel-website-ui",
    index: "06",
    title: "Travel Website UI Design",
    category: "Web & Dashboard",
    behanceUrl:
      "https://www.behance.net/gallery/184674631/Travel-Website-UI-Design",
    imageSrc: "/images/uiux/travel-website.webp",
    fallbackImageSrc:
      "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/9d820b184674631.Y3JvcCwxMTUwLDkwMCwyNSww.png",
    tools: ["Figma", "Adobe Photoshop"],
    tags: ["Web Design", "Travel Agency", "Website", "UI/UX"],
  },
  {
    id: "it-service-website-ui",
    index: "07",
    title: "IT Service Website UI Design",
    category: "Web & Dashboard",
    behanceUrl:
      "https://www.behance.net/gallery/184674045/IT-Service-Website-UI-Design",
    imageSrc: "/images/uiux/it-service-website.webp",
    fallbackImageSrc:
      "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/4ae3c2184674045.Y3JvcCwxMTUwLDkwMCwyNSww.png",
    tools: ["Figma", "Adobe Photoshop"],
    tags: ["Web Design", "Website", "UI/UX", "UI Design"],
  },
];
