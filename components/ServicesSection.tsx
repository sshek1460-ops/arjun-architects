"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { Building2, Home, Box, Paintbrush, HardHat } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const services = [
  { icon: Building2, title: "Architectural Design", desc: "Custom home plans, elevations, 3D renderings, and structural drawings tailored to your lifestyle and budget.", price: "from ₹85/sq.ft" },
  { icon: Home, title: "Residential Construction", desc: "End-to-end construction of villas, apartments, and independent homes with premium materials and quality assurance.", price: "from ₹1,650/sq.ft" },
  { icon: Box, title: "3D Visualization", desc: "Photorealistic 3D walkthroughs and VR-ready models so you can see your dream home before it's built.", price: "from ₹15,000" },
  { icon: Paintbrush, title: "Interior Design", desc: "Complete interior solutions — modular kitchen, wardrobes, false ceilings, flooring, lighting, and furnishings.", price: "from ₹450/sq.ft" },
  { icon: HardHat, title: "Project Management", desc: "Permits, contractor coordination, material sourcing, and site supervision through every phase of construction.", price: "from 8% of project" },
]

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".svc", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top bottom-=80" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="services" className="py-24 md:py-32 relative bg-brand-charcoal">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal via-brand-navy/5 to-brand-charcoal pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs tracking-[0.2em] uppercase text-brand-gold font-semibold">Services</span>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            What We{" "}<span className="text-brand-gold">Offer</span>
          </h2>
          <p className="text-brand-silver/60 max-w-xl mx-auto">From concept to completion — we handle every aspect of your architectural journey with precision and care.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {services.map(s => (
            <motion.div key={s.title} className="svc bg-brand-navy/40 border border-brand-silver/10 rounded-xl p-6 hover:border-brand-gold/30 hover:shadow-[0_0_30px_-8px_rgba(212,175,55,0.06)] transition-all duration-500 group"
              whileHover={{ y: -3, scale: 1.01 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="w-12 h-12 rounded-lg bg-brand-gold/10 flex items-center justify-center mb-4 group-hover:bg-brand-gold/20 group-hover:scale-110 transition-all duration-300">
                <s.icon className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="text-white font-semibold mb-2">{s.title}</h3>
              <p className="text-brand-silver/60 text-sm leading-relaxed">{s.desc}</p>
              <div className="text-brand-gold/80 text-xs font-semibold mt-3">{s.price}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
