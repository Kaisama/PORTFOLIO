"use client";

import React from "react";
import { motion } from "framer-motion";
import { SERVICES } from "@/data/portfolio-data";
import {
  Rocket,
  Palette,
  ShoppingBag,
  Layers,
  Cpu,
  Activity,
  Sparkles,
  CheckCircle2,
  type LucideIcon
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Rocket,
  Palette,
  ShoppingBag,
  Layers,
  Cpu,
  Activity,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Services & Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            What I Bring to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">
              Your Engineering Team
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400">
            Core areas where I design, build and ship production software — from full-stack platforms to
            specialised tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || Rocket;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative p-7 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-500/30 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/30 group overflow-hidden flex flex-col"
              >
                {/* Top accent line */}
                <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${service.gradient} opacity-60`} />

                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${service.gradient} flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-extrabold font-mono text-white/[0.06] group-hover:text-white/[0.12] transition-colors select-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed mb-5">
                  {service.description}
                </p>

                <ul className="mt-auto space-y-2 pt-4 border-t border-white/5">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2 text-xs sm:text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
