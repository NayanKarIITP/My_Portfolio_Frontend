import { Navigation } from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import { ExperienceSection } from "@/components/experience-section"
import { CaseStudiesSection } from "@/components/case-studies"
import { ProjectsSection } from "@/components/projects-section"
import SkillsSection from "@/components/skills-section"
import { EducationSection } from "@/components/education-section"
import ContactSection from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppFab } from "@/components/whatsapp-fab"

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[900px]" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-220px] h-[520px] w-[900px] max-w-[140vw] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />
      <Navigation />
      <main className="relative">
        <HeroSection />
        <ExperienceSection />
        <CaseStudiesSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
