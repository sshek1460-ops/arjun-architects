import HeroSection from "@/components/HeroSection"
import AboutSection from "@/components/AboutSection"
import ServicesSection from "@/components/ServicesSection"
import ProjectGallery from "@/components/ProjectGallery"
import ThreeGlance from "@/components/ThreeGlance"
import TestimonialsSection from "@/components/TestimonialsSection"
import EstimateSection from "@/components/EstimateSection"
import ContactSection from "@/components/ContactSection"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectGallery />
      <ThreeGlance />
      <TestimonialsSection />
      <EstimateSection />
      <ContactSection />
    </main>
  )
}
