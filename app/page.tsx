import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProjectsSection } from "@/components/projects-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="pt-16">
  <section id="hero" className="scene scene-hero">
    <div className="scene-bg" />
    <HeroSection />
  </section>

  <section id="about" className="scene scene-about">
    <div className="scene-bg" />
    <AboutSection />
  </section>

  <section id="projects" className="scene scene-projects">
    <div className="scene-bg" />
    <ProjectsSection />
  </section>

  <ContactSection />
  <Footer />
</main>

    </>
  )
}
