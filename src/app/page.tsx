import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ServicesSection from "@/components/ServicesSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import ThreeBackground from "@/components/ThreeBackground";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] text-white selection:bg-cyan-500/30 selection:text-cyan-300 relative">
      {/* Interactive 3D Canvas Background */}
      <ThreeBackground />

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 bg-grid-pattern opacity-40 pointer-events-none z-[1]" />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* About Me Section */}
      <AboutSection />

      {/* Shipped Projects Showcase (top 4 + link to /projects) */}
      <ProjectsSection preview />

      {/* Client Testimonials & Endorsements */}
      <TestimonialsSection />

      {/* Engineering Services & Expertise */}
      <ServicesSection />

      {/* Career & Work Experience */}
      <ExperienceSection />

      {/* Skills Arsenal & Education */}
      <SkillsSection />

      {/* Contact & Inquiries */}
      <ContactSection />
    </main>
  );
}

