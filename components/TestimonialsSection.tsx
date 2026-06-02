"use client"
import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { motion } from "framer-motion"
import { Star } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  { name: "Harshan Kumar M", text: "Best place for Architectural construction. The way Nagarjun sir cooperated with our design process is great. Best in locality!", rating: 5 },
  { name: "Vinay Kumar", text: "One of the best teams I've come across. They're very friendly & understanding. They come up with very unique ideas & patiently work with you.", rating: 5 },
  { name: "Nadhi Photography", text: "Arjun Architect and Dinesh transformed our space into a beautiful home. The entire team is extremely creative, hardworking and dedicated. The highlight is their sincerity and honesty.", rating: 5 },
  { name: "Anita S.", text: "Highly professional and reliable. They guided us through every step of building our dream home. Would recommend to anyone in Kollegala.", rating: 5 },
]

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    gsap.fromTo(".tst-title", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" } })
    gsap.fromTo(".tst-card", { opacity: 0, x: (i) => i % 2 === 0 ? -80 : 80, rotateY: (i) => i % 2 === 0 ? -10 : 10 }, { opacity: 1, x: 0, rotateY: 0, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 20%", scrub: 1 } })
  }, { scope: ref })

  useEffect(() => {
    const h = () => ScrollTrigger.refresh()
    window.addEventListener("load", h); window.addEventListener("resize", h)
    return () => { window.removeEventListener("load", h); window.removeEventListener("resize", h) }
  }, [])

  return (
    <section ref={ref} className="py-24 md:py-32 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="tst-title text-xs tracking-[0.2em] uppercase text-brand-gold font-semibold">Testimonials</span>
          <h2 className="tst-title font-display text-4xl md:text-5xl text-brand-navy">What Our{" "}<span className="text-brand-gold">Clients Say</span></h2>
          <p className="text-brand-navy/50 max-w-xl mx-auto">Real feedback from real clients — our reputation speaks for itself.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map(t => (
            <motion.div key={t.name} className="tst-card bg-brand-silver rounded-xl p-8 relative hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="w-4 h-4 text-brand-gold fill-brand-gold" />)}
              </div>
              <p className="text-brand-navy/70 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="border-t border-brand-silver-dark pt-4">
                <div className="font-semibold text-brand-navy text-sm">{t.name}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
