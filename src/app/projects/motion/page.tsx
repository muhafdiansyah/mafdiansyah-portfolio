import type { Metadata } from "next";
import { MotionPortfolioClient } from "@/components/motion/MotionPortfolioClient";

export const metadata: Metadata = {
  title: "Motion Design & Video Editing (RayquazaMV)",
  description:
    "Music videos, kinetic typography, Hololive collaborations, and freelance motion graphics commissions by Muhammad Afdiansyah (RayquazaMV).",
};

export default function MotionProjectsPage() {
  return <MotionPortfolioClient />;
}
