"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  User,
  Sparkles,
  MapPin,
  Briefcase,
  GraduationCap,
  ArrowUpRight
} from "lucide-react";

export default function AboutSection() {
  const highlights = [
    { label: "Experience", value: "Nearly 3 Years", sub: "Production Full-Stack Engineering" },
    { label: "Products Delivered", value: "14+ Platforms", sub: "Across SaaS, E-Commerce & Tools" },
    { label: "Current Role", value: "Software Engineer", sub: "Blueletter India" },
    { label: "Education", value: "B.Tech CSE & IT", sub: "DIT University (2020 - 2024)" },
  ];

  const corePhilosophy = [
    {
      title: "Clean Architecture & Performance First",
      desc: "Every component, API route, and database query is structured for high throughput, maintainability, and stable layouts."
    },
    {
      title: "Solving Real Business Bottlenecks",
      desc: "Whether building an in-browser canvas tool that cuts pre-print turnaround from hours to seconds or building complex LIS diagnostic pipelines, the goal is always measurable ROI."
    },
    {
      title: "Continuous Innovation & Adaptability",
      desc: "From porting MERN chat widgets into native WordPress plugins (installable on any WordPress site) to integrating OpenAI LLM APIs and MapLibre geospatial engines."
    }
  ];

  return (
    <section id="about" className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium mb-3">
            <User className="w-3.5 h-3.5" />
            <span>Engineer Bio & Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Passionate About Building <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">
              High-Velocity Digital Products
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400">
            A closer look into my journey, engineering philosophy, and what drives my work every day.
          </p>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Identity Card + Quick Highlights (fills the column on desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
          <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-xl relative overflow-hidden group">
            {/* Ambient Background Gradient */}
            <div className="absolute -right-20 -top-20 w-52 h-52 bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-transparent rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform" />

            {/* Profile Avatar Badge */}
            <div className="relative mb-6">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-500 to-indigo-600 flex items-center justify-center text-white font-black text-3xl shadow-2xl shadow-cyan-500/30 ring-4 ring-white/10 group-hover:scale-105 transition-transform">
                AB
              </div>
              <div className="absolute -bottom-2 left-16 px-2.5 py-0.5 rounded-full bg-emerald-500 border-2 border-[#030712] text-black font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping" />
                Active
              </div>
            </div>

            {/* Name & Headline */}
            <h3 className="text-2xl font-bold text-white mb-1">Akshat Bisht</h3>
            <p className="text-sm font-mono text-cyan-400 mb-4">Software Engineer &bull; Full-Stack Developer</p>

            <div className="space-y-3 text-xs text-gray-300 mb-6 border-y border-white/5 py-4">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Dehradun, Uttarakhand, India (Remote & Relocation Ready)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Software Engineer at <strong>Blueletter India</strong></span>
              </div>
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-purple-400 shrink-0" />
                <span>B.Tech in Computer Science & IT — DIT University</span>
              </div>
            </div>

            {/* Direct LinkedIn Button */}
            <a
              href="https://www.linkedin.com/in/akshat-bisht-4a00b8245/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-[#0a66c2]/20 hover:bg-[#0a66c2]/30 border border-[#0a66c2]/40 text-[#70b5f9] hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-[#0a66c2]/25 group/link"
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </a>
          </div>

            {/* Quick Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md hover:border-cyan-500/30 transition-colors flex flex-col justify-between"
                >
                  <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider mb-2">
                    {h.label}
                  </div>
                  <div>
                    <div className="text-lg sm:text-xl font-extrabold text-white mb-0.5">
                      {h.value}
                    </div>
                    <div className="text-[11px] text-gray-400">{h.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Bio Narrative & Engineering Values */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Story Paragraphs */}
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-xl space-y-4 text-sm sm:text-base text-gray-300 leading-relaxed">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                The Story Behind the Code
              </h4>
              <p>
                I am a Software Engineer with nearly <strong>3 years of professional experience</strong> architecting, 
                building, and maintaining production-grade web applications. Over the course of my career at 
                <strong> Ebizon</strong> and currently at <strong>Blueletter India</strong>, I have engineered and shipped 
                more than <strong>14 client-facing products</strong> spanning diverse verticals: complex healthcare diagnostics, 
                geospatial climate resilience dashboards, psychometric assessment tools, and high-conversion e-commerce storefronts.
              </p>
              <p>
                What sets my engineering approach apart is a deep commitment to <strong>full-cycle ownership</strong>. I don&apos;t 
                just write code; I collaborate directly with stakeholders, designers, and clients to translate complex business 
                requirements into resilient architecture. Whether it&apos;s writing high-performance REST APIs, crafting complex 
                in-browser canvas configurators with <strong>Fabric.js</strong>, or building custom <strong>Shopify & WordPress plugins</strong>, 
                I treat performance, scalability, and user experience as first-class citizens.
              </p>
              <p>
                Outside of software engineering, I am a <strong>Silver Medalist in Powerlifting</strong>, a <strong>National-level Judo competitor</strong>, 
                and served as the <strong>President of the Personality Development Club</strong> at DIT University. The discipline, 
                resilience, and focus cultivated through athletics directly inform my engineering work ethic: stay composed under pressure, 
                iterate relentlessly, and always deliver on commitments.
              </p>
            </div>

            {/* Core Values / Philosophy */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {corePhilosophy.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-3 font-mono text-xs font-bold">
                    0{idx + 1}
                  </div>
                  <h5 className="text-xs font-bold text-white mb-1.5">{item.title}</h5>
                  <p className="text-[11px] text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
