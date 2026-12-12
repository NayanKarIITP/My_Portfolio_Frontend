import { Navigation } from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import { ExperienceSection } from "@/components/experience-section"
import { ProjectsSection } from "@/components/projects-section"
import SkillsSection from "@/components/skills-section"
import { EducationSection } from "@/components/education-section"
import ContactSection from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppFab } from "@/components/whatsapp-fab"

export default function Home() {
  return (
    <>
      <Navigation />
      <HeroSection />
      <main className="mx-auto max-w-[60rem] px-5 sm:px-8">
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
