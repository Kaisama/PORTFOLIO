"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS, Project } from "@/data/portfolio-data";
import {
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Lock,
  Globe,
  ChevronRight
} from "lucide-react";

type ProjectsSectionProps = {
  /** Home page preview: show only the top featured projects plus an "Explore all" link. */
  preview?: boolean;
};

const PREVIEW_COUNT = 4;

export default function ProjectsSection({ preview = false }: ProjectsSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: "all", label: `All Projects (${PROJECTS.length})` },
    { id: "saas-mern", label: "MERN & Full-Stack" },
    { id: "wordpress-cms", label: "WordPress & CMS" },
    { id: "canvas-tools", label: "Canvas & Interactive Tools" },
    { id: "shopify-ecommerce", label: "Shopify & E-Commerce" },
    { id: "healthcare-analytics", label: "Healthcare & Analytics" }
  ];

  const filteredProjects = preview
    ? PROJECTS.filter((p) => p.featured).slice(0, PREVIEW_COUNT)
    : activeTab === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section
      id="projects"
      className={`px-4 sm:px-6 lg:px-8 relative z-10 ${preview ? "py-8 sm:py-10 border-t border-white/5" : "pt-28 pb-16"}`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Production Portfolio & Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Featured Work & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">
                Shipped Client Products
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-gray-400 max-w-md">
            Every project below is an active production system, client deployment, or commercial product engineered with high uptime, clean architecture, and business metrics.
          </p>
        </div>

        {/* Category Filter Tabs (full projects page only) */}
        {!preview && (
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 scale-[1.02]"
                    : "bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08] border border-white/5"
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
        )}

        {/* Projects Grid */}
        <motion.div
          layout
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${preview ? "" : "lg:grid-cols-3"}`}
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                key={project.id}
                className="group relative rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-500/40 p-6 flex flex-col justify-between backdrop-blur-xl transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-950/40 hover:-translate-y-1.5 overflow-hidden"
              >
                {/* Background Ambient Glow */}
                <div
                  className={`absolute -right-20 -top-20 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity bg-gradient-to-br ${project.gradient}`}
                />

                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold px-2.5 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-800/40">
                      {project.role}
                    </span>
                    {project.featured && (
                      <span className="flex items-center gap-1 text-[11px] font-medium text-amber-300 bg-amber-950/40 border border-amber-800/40 px-2 py-0.5 rounded-full">
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                    {project.title}
                  </h3>
                  <div className="text-xs text-gray-400 font-medium mb-3">
                    {project.subtitle}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-300 line-clamp-3 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Key Highlights Bullets */}
                  <div className="space-y-1.5 mb-5 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                    {project.highlights.slice(0, 2).map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Impact Metric Card */}
                  <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-900/40 text-emerald-300 text-xs mb-5 flex items-start gap-2 font-medium">
                    <span className="text-emerald-400 font-bold shrink-0">Impact:</span>
                    <span className="line-clamp-2">{project.impact}</span>
                  </div>
                </div>

                {/* Bottom Footer: Tags & Actions */}
                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.04] text-gray-300 border border-white/5 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Link / Buttons */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors group/link"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                        <Lock className="w-3 h-3 text-amber-400" />
                        <span>Enterprise / NDA Portal</span>
                      </span>
                    )}

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs text-gray-400 hover:text-white px-2 py-1 rounded hover:bg-white/5 transition-colors flex items-center gap-1"
                    >
                      <span>Deep Dive</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Explore All Projects CTA (home page preview only) */}
        {preview && (
          <div className="mt-8 flex justify-center">
            <Link
              href="/projects"
              className="group px-7 py-3.5 rounded-full text-sm font-semibold bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.03] active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Explore All {PROJECTS.length} Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}

        {/* Modal for Deep Dive Case Study */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-[#0b1329] border border-cyan-500/30 rounded-2xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative"
              >
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div>
                    <span className="text-xs font-mono uppercase text-cyan-400 px-2.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40">
                      {selectedProject.role}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-2">
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm text-gray-400">{selectedProject.subtitle}</p>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-5 text-gray-300 text-sm">
                  <div>
                    <h4 className="text-xs uppercase font-mono text-cyan-300 mb-1">Architecture & Overview</h4>
                    <p className="leading-relaxed">{selectedProject.description}</p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase font-mono text-cyan-300 mb-2">Key Engineering Highlights</h4>
                    <ul className="space-y-2">
                      {selectedProject.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300">
                    <span className="font-bold block text-xs uppercase mb-1">Business Impact</span>
                    <p>{selectedProject.impact}</p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase font-mono text-cyan-300 mb-2">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((t, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md font-mono text-xs text-gray-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedProject.link && (
                    <div className="pt-4 flex justify-end">
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium text-xs flex items-center gap-2 hover:brightness-110 shadow-lg shadow-cyan-500/30"
                      >
                        <span>Open Live Production Site</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
