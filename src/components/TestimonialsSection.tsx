"use client";

import React from "react";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/portfolio-data";
import { Star, Quote, Sparkles, CheckCircle2, Building2 } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Client Trust & Industry Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            What Engineering Leaders & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">
              Founders Say
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400">
            Real outcomes from enterprise executives and founders who trusted me to architect their critical applications.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.12 }}
              className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-500/40 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-950/40 flex flex-col justify-between group overflow-hidden"
            >
              {/* Subtle Ambient Glow */}
              <div
                className={`absolute -right-16 -top-16 w-36 h-36 rounded-full blur-3xl pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity bg-gradient-to-br ${t.gradient}`}
              />

              <div>
                {/* Quote Icon & Tag */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                    <Quote className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-cyan-950/50 text-cyan-300 border border-cyan-800/30">
                    {t.tag}
                  </span>
                </div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-[15px] text-gray-300 leading-relaxed italic mb-8 relative z-10">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-5 border-t border-white/5 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm tracking-wider shadow-md shadow-cyan-500/20 shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                    <span>{t.name}</span>
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  </div>
                  <div className="text-xs text-gray-400 font-medium">
                    {t.role}
                  </div>
                  <div className="text-[11px] font-mono text-cyan-400/90 mt-0.5 flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-cyan-400" />
                    <span>{t.company}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
