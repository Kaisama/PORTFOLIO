"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Send,
  Sparkles,
  MapPin,
  CheckCircle2,
  MessageSquare,
  ArrowUpRight,
  Copy,
  Check
} from "lucide-react";
import confetti from "canvas-confetti";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Full SaaS / MERN App",
    budget: "$1k - $3k",
    message: ""
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("bishtakshat64@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    setFormSubmitted(true);
    // Construct mailto link fallback
    const mailtoLink = `mailto:bishtakshat64@gmail.com?subject=Portfolio Inquiry: ${encodeURIComponent(formData.projectType)} from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nBudget: ${formData.budget}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left Column: Direct Info & Value Prop */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for New Projects & Teams</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
                Let&apos;s Build Something <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
                  Exceptional.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                Have an ambitious SaaS idea, need a custom Shopify storefront, or looking to hire an experienced full-stack engineer? I&apos;m ready to jump in.
              </p>
            </div>

            {/* Direct Connect Pills */}
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-gray-400">EMAIL</div>
                    <div className="text-sm font-semibold text-white">bishtakshat64@gmail.com</div>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white transition-colors"
                  title="Copy email"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <a
                href="tel:+917055863833"
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between group hover:border-emerald-500/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-gray-400">PHONE / WHATSAPP</div>
                    <div className="text-sm font-semibold text-white">+91 7055863833</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-400 transition-colors" />
              </a>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-gray-400">LOCATION</div>
                  <div className="text-sm font-semibold text-white">Dehradun, Uttarakhand, India (IST / Remote)</div>
                </div>
              </div>
            </div>

            {/* Social / Work Links */}
            <div>
              <div className="text-xs font-mono text-gray-400 mb-3">CONNECT & REPOSITORIES</div>
              <div className="flex gap-3">
                <a
                  href="https://github.com/bishtakshat64"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-500/40 text-gray-300 hover:text-white text-xs font-medium flex items-center gap-2 transition-all"
                >
                  <svg className="w-4 h-4 text-cyan-400 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/akshat-bisht-4a00b8245/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-indigo-500/40 text-gray-300 hover:text-white text-xs font-medium flex items-center gap-2 transition-all"
                >
                  <svg className="w-4 h-4 text-indigo-400 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-3 p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-xl">
            <h3 className="text-xl font-bold text-white mb-2">Send a Direct Message</h3>
            <p className="text-xs sm:text-sm text-gray-400 mb-6">
              Fill in your project brief or requirement below and I will respond within 12 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1.5">YOUR NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-cyan-500 focus:outline-none text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1.5">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-cyan-500 focus:outline-none text-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1.5">PROJECT TYPE</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0a0f1d] border border-white/10 focus:border-cyan-500 focus:outline-none text-white text-sm"
                  >
                    <option value="Full SaaS / MERN App">Full SaaS / MERN App</option>
                    <option value="Canvas / Fabric.js Web Tool">Canvas / Fabric.js Web Tool</option>
                    <option value="Custom Shopify Store / Theme">Custom Shopify Store / Theme</option>
                    <option value="WordPress Plugin / Custom Theme">WordPress Plugin / Custom Theme</option>
                    <option value="Full-Time / Contract Engineering Role">Full-Time / Contract Engineering Role</option>
                    <option value="AI / OpenAI API Feature Integration">AI / OpenAI API Feature Integration</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1.5">ESTIMATED BUDGET / ENGAGEMENT</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0a0f1d] border border-white/10 focus:border-cyan-500 focus:outline-none text-white text-sm"
                  >
                    <option value="Full-Time Employment / Retainer">Full-Time Employment / Retainer</option>
                    <option value="Under $1,500">Under $1,500</option>
                    <option value="$1,500 - $3,500">$1,500 - $3,500</option>
                    <option value="$3,500 - $8,000">$3,500 - $8,000</option>
                    <option value="$8,000+">$8,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 mb-1.5">PROJECT DETAILS / ROLE OVERVIEW</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your timeline, project goals, or specific tech requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-cyan-500 focus:outline-none text-white text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Project Inquiry</span>
              </button>

              {formSubmitted && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Inquiry prepared! Your default mail client has also been opened to confirm.</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            &copy; 2026 <span className="text-white font-medium">Akshat Bisht</span>. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono">Engineered with Next.js &bull; Tailwind &bull; Three.js</span>
            <a href="#" className="hover:text-cyan-400 transition-colors">Back to Top ↑</a>
          </div>
        </div>
      </div>
    </section>
  );
}
