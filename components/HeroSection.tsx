"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Crown } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = textRef.current?.querySelectorAll(".char")
      if (chars) {
        gsap.fromTo(chars, { y: 60, opacity: 0, rotateX: -15 }, { y: 0, opacity: 1, rotateX: 0, duration: 0.7, stagger: 0.025, ease: "power3.out", delay: 0.1 })
      }
      gsap.fromTo(".hero-sub", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, delay: 0.3, ease: "power2.out" })
      gsap.fromTo(".hero-cta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, delay: 0.5, ease: "power2.out" })
      gsap.to(".hero-parallax", { y: -80, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 1 } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80" alt="Architecture" fill className="hero-parallax object-cover" sizes="100vw" priority />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/70 via-brand-navy/50 to-brand-charcoal" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-gold/6 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div ref={textRef} className="space-y-6">
          <div className="hero-sub inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-gold/20 bg-brand-navy/60 backdrop-blur-sm text-brand-gold-light text-xs tracking-widest uppercase mb-4">
            <Crown className="w-3.5 h-3.5" />
            Kollegala&apos;s Trusted Architectural Firm
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-none text-balance">
            {"We Build".split("").map((c, i) => (
              <span key={i} className="char inline-block">{c === " " ? "\u00A0" : c}</span>
            ))}
            {" "}
            <span className="text-brand-gold">
              {"Your".split("").map((c, i) => (
                <span key={i} className="char inline-block">{c === " " ? "\u00A0" : c}</span>
              ))}
            </span>
            <br />
            {"Dream...".split("").map((c, i) => (
              <span key={i} className="char inline-block">{c === " " ? "\u00A0" : c}</span>
            ))}
          </h1>

          <p className="hero-sub text-brand-silver/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Award-winning architectural design, residential construction, and interior solutions
            <br className="hidden md:block" />
            — crafted with integrity and precision in Kollegala, Karnataka.
          </p>

          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a href="#contact" className="group relative inline-flex items-center gap-2 bg-brand-gold text-brand-navy px-8 py-3.5 rounded font-bold tracking-wide overflow-hidden hover:bg-brand-gold-light transition-colors duration-300">
              Get a Free Consultation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#projects" className="inline-flex items-center gap-2 text-brand-silver hover:text-brand-gold px-8 py-3.5 rounded border border-brand-silver/20 hover:border-brand-gold/30 transition-all group">
              View Our Work <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="w-6 h-10 rounded-full border-2 border-brand-gold/30 flex items-start justify-center pt-2">
          <div className="w-1 h-3 rounded-full bg-gradient-to-b from-brand-gold to-brand-gold-dark" />
        </motion.div>
      </div>
    </section>
  )
}
