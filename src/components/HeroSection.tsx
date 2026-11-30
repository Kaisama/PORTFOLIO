"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, Code2, Sparkles, Download, Layers, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  const stats = [
    { value: "3+", label: "Years Experience", subtext: "Production Web Engineering" },
    { value: "14+", label: "Live Client Products", subtext: "SaaS, E-Commerce & Tools" },
    { value: "60M+", label: "Ecosystem Reach", subtext: "WordPress & Shopify Deployments" },
    { value: "100%", label: "Turnaround Boost", subtext: "Custom In-Browser Tooling" }
  ];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-500/15 via-indigo-600/10 to-purple-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl mb-6 shadow-inner shadow-white/5"
        >
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs sm:text-sm font-medium text-gray-300">
            Full-Stack Software Engineer &bull; MERN &bull; Shopify &bull; Custom CMS
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            Open for Hire & Freelance
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.12]"
        >
          Building High-Impact <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">
            Web Applications & Scalable Platforms
          </span>
        </motion.h1>

        {/* Subtitle / Pitch */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto text-base sm:text-lg text-gray-400 leading-relaxed mb-10"
        >
          Hi, I&apos;m <span className="text-white font-semibold">Akshat Bisht</span>. I engineer production-grade 
          systems on the <span className="text-cyan-300 font-medium">MERN Stack</span>, craft bespoke 
          in-browser <span className="text-indigo-300 font-medium">Canvas Tools (Fabric.js)</span>, design high-converting 
          <span className="text-purple-300 font-medium"> Shopify Storefronts</span>, and integrate 
          <span className="text-emerald-300 font-medium"> OpenAI LLM APIs</span> that deliver measurable business growth.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
        >
          <a
            href="#projects"
            className="group px-7 py-3.5 rounded-full text-sm font-semibold bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.03] active:scale-95 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-cyan-200" />
            <span>Explore Live Projects</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="px-7 py-3.5 rounded-full text-sm font-semibold bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/10 hover:border-white/20 backdrop-blur-xl transition-all hover:scale-[1.03] active:scale-95 flex items-center gap-2"
          >
            <Mail className="w-4 h-4 text-cyan-400" />
            <span>Hire Me / Work Together</span>
          </a>

          <a
            href="tel:+917055863833"
            className="px-5 py-3.5 rounded-full text-sm font-semibold bg-white/[0.03] hover:bg-white/[0.08] text-gray-300 hover:text-white border border-white/10 transition-all flex items-center gap-2"
            title="+91 7055863833"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">+91 7055863833</span>
            <span className="sm:hidden">Call</span>
          </a>
        </motion.div>

        {/* Quick Highlights / Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.07] backdrop-blur-md hover:border-cyan-500/30 transition-all hover:-translate-y-1 group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300 mb-1 group-hover:scale-105 transition-transform origin-left">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-gray-200">
                {stat.label}
              </div>
              <div className="text-[11px] text-gray-400 font-mono mt-0.5">
                {stat.subtext}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Tech Pillars Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-2.5 mt-10 text-xs text-gray-400"
        >
          <span className="text-gray-400 font-mono text-[11px] mr-1 flex items-center gap-1">
            <Code2 className="w-3.5 h-3.5 text-cyan-400" /> Core Pillars:
          </span>
          <span className="px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40 text-cyan-300 font-medium">
            React & Next.js
          </span>
          <span className="px-3 py-1 rounded-full bg-indigo-950/40 border border-indigo-800/40 text-indigo-300 font-medium">
            Node & Express APIs
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 font-medium">
            Shopify Storefronts
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-950/40 border border-amber-800/40 text-amber-300 font-medium">
            Fabric.js Canvas
          </span>
          <span className="px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-300 font-medium">
            OpenAI & LLMs
          </span>
          <span className="px-3 py-1 rounded-full bg-blue-950/40 border border-blue-800/40 text-blue-300 font-medium">
            Custom WP Plugins
          </span>
        </motion.div>
      </div>
    </section>
  );
}
