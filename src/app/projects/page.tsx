import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import ThreeBackground from "@/components/ThreeBackground";

export const metadata: Metadata = {
  title: "Projects — Akshat Bisht | Full-Stack Software Engineer",
  description:
    "All shipped production projects by Akshat Bisht: MERN platforms, Fabric.js canvas tools, Shopify storefronts, healthcare and analytics systems.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#030712] text-white selection:bg-cyan-500/30 selection:text-cyan-300 relative">
      <ThreeBackground />
      <div className="fixed inset-0 bg-grid-pattern opacity-40 pointer-events-none z-[1]" />

      <Navbar />

      <ProjectsSection />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-gray-400">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <div>
          &copy; 2026 <span className="text-white font-medium">Akshat Bisht</span>. All rights reserved.
        </div>
      </div>
    </main>
  );
}
