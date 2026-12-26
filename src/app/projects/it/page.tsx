import type { Metadata } from "next";
import { ITPortfolioClient } from "@/components/it/ITPortfolioClient";

export const metadata: Metadata = {
  title: "System Analysis & Project Management",
  description:
    "Structured case studies of enterprise software projects led by Muhammad Afdiansyah as System Analyst and IT Project Manager at QUICK Traktor.",
};

export default function ITProjectsPage() {
  return <ITPortfolioClient />;
}
