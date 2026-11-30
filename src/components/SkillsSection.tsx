"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio-data";
import { Terminal, Award, BookOpen, Trophy } from "lucide-react";

export default function SkillsSection() {
  const achievements = [
    { title: "President, Personality Development Club", org: "DIT University" },
    { title: "Event Manager, Research Club", org: "DIT University" },
    { title: "Silver Medalist, Powerlifting Championship", org: "Athletic Milestone" },
    { title: "Judo Competitor", org: "District, State & National Level" },
  ];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>Technical Capabilities & Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Skills & Arsenal
          </h2>
          <p className="text-sm sm:text-base text-gray-400">
            A comprehensive breakdown of technologies, frameworks, and specialized tools I utilize daily to engineer high-velocity solutions.
          </p>
        </div>

        {/* Skills Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-500/30 backdrop-blur-xl transition-all"
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-white/5 pb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                {category.category}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg">{skill.icon}</span>
                      <span className="text-xs sm:text-sm font-medium text-gray-200 group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/50 text-cyan-400 border border-cyan-800/30">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education & Achievements Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Education */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-xl">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-white/5 pb-3">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              Education
            </h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h4 className="font-bold text-white text-sm sm:text-base">
                    Bachelor of Technology — Computer Science & IT
                  </h4>
                  <span className="text-xs font-mono text-cyan-400 shrink-0">2020 – 2024</span>
                </div>
                <div className="text-xs text-gray-400 font-medium">DIT University &bull; Dehradun, Uttarakhand</div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h4 className="font-bold text-white text-sm sm:text-base">Intermediate (Senior Secondary)</h4>
                  <span className="text-xs font-mono text-cyan-400 shrink-0">2018 – 2019</span>
                </div>
                <div className="text-xs text-gray-400 font-medium">SGRR Public School</div>
              </div>
            </div>
          </div>

          {/* Achievements & Athletics */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-xl">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-white/5 pb-3">
              <Trophy className="w-5 h-5 text-amber-400" />
              Leadership & Athletics
            </h3>
            <div className="space-y-3">
              {achievements.map((a, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between"
                >
                  <span className="text-xs sm:text-sm font-medium text-gray-200">
                    {a.title}
                  </span>
                  <span className="text-xs font-mono text-amber-400 bg-amber-950/40 px-2.5 py-0.5 rounded-full border border-amber-800/30">
                    {a.org}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
