"use client";

import React from "react";
import { motion } from "framer-motion";
import { FREELANCE_SERVICES } from "@/data/portfolio-data";
import {
  Rocket,
  Palette,
  ShoppingBag,
  Layers,
  Cpu,
  Activity,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from "lucide-react";

export default function ServicesSection() {
  const iconMap: Record<string, any> = {
    Rocket,
    Palette,
    ShoppingBag,
    Layers,
    Cpu,
    Activity,
  };

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Freelance & Engineering Services</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            How I Can Help Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">
              Product & Business Grow
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400">
            Whether you need a full SaaS application engineered from scratch, high-speed Shopify stores, or custom canvas configurators, I deliver production solutions that scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FREELANCE_SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || Rocket;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-500/30 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-cyan-950/30 group flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${service.gradient} flex items-center justify-center text-white mb-6 shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>
                  <div className="text-xs font-mono text-cyan-400/90 mb-4">
                    {service.tagline}
                  </div>

                  <p className="text-sm text-gray-300 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors pt-4 border-t border-white/5"
                >
                  <span>Request Quote / Consult</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
