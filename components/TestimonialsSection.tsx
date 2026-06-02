"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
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
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".tst", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top bottom-=80" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-24 md:py-32 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs tracking-[0.2em] uppercase text-brand-gold font-semibold">Testimonials</span>
          <h2 className="font-display text-4xl md:text-5xl text-brand-navy">
            What Our{" "}<span className="text-brand-gold">Clients Say</span>
          </h2>
          <p className="text-brand-navy/50 max-w-xl mx-auto">Real feedback from real clients — our reputation speaks for itself.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map(t => (
            <motion.div key={t.name} className="tst bg-brand-silver rounded-xl p-8 relative hover:shadow-lg transition-shadow duration-500"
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
