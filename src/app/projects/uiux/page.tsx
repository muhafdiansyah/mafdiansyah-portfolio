import type { Metadata } from "next";
import { UIUXPortfolioClient } from "@/components/uiux/UIUXPortfolioClient";

export const metadata: Metadata = {
  title: "UI/UX Design Archive",
  description:
    "Published UI/UX design explorations and interface concepts by Muhammad Afdiansyah on Behance.",
};

export default function UIUXProjectsPage() {
  return <UIUXPortfolioClient />;
}
