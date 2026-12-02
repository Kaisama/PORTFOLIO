"use client";

import React from "react";
import { motion } from "framer-motion";
import { TESTIMONIALS, CLIENTS } from "@/data/portfolio-data";
import { Quote, Sparkles, Building2 } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Clients & Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Trusted by Teams in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">
              Healthcare, Research & Commerce
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400">
            Production software built for organizations across several industries.
          </p>
        </div>

        {/* Featured testimonial(s) */}
        <div className="max-w-3xl mx-auto space-y-6">
          {TESTIMONIALS.map((t) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="relative p-8 sm:p-10 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-500/40 backdrop-blur-xl transition-colors duration-300 overflow-hidden"
            >
              <div
                className={`absolute -right-16 -top-16 w-40 h-40 rounded-full blur-3xl pointer-events-none opacity-25 bg-gradient-to-br ${t.gradient}`}
              />

              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400">
                  <Quote className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-cyan-950/50 text-cyan-300 border border-cyan-800/30">
                  {t.tag}
                </span>
              </div>

              <blockquote className="text-base sm:text-lg text-gray-300 leading-relaxed italic mb-6 relative z-10">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <figcaption className="pt-5 border-t border-white/5 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm tracking-wider shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-base font-bold text-white">{t.name}</div>
                  <div className="text-xs text-gray-400 font-medium">{t.role}</div>
                  <div className="text-[11px] font-mono text-cyan-400/90 mt-0.5 flex items-center gap-1">
                    <Building2 className="w-3 h-3" />
                    <span>{t.company}</span>
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Organizations built for */}
        <div className="mt-8">
          <p className="text-center text-xs font-mono uppercase tracking-wider text-gray-500 mb-4">
            Organizations I&apos;ve built for
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {CLIENTS.map((c) => (
              <div
                key={c.name}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center"
              >
                <div className="text-sm font-semibold text-white leading-snug">{c.name}</div>
                <div className="text-[11px] text-gray-500 mt-1">{c.industry}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
