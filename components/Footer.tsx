"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { motion } from "framer-motion"
import { Crown } from "lucide-react"

export default function Footer() {
  const creditRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      tl.fromTo(".foot-line", { scaleX: 0 }, { scaleX: 1, duration: 0.8 })
      tl.fromTo(".foot-text", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.3")
      tl.fromTo(".foot-star", { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 0.4, stagger: 0.08 }, "-=0.3")
    }, creditRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer className="bg-brand-navy border-t border-brand-gold/10 pt-12 pb-0">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 pb-10 border-b border-brand-gold/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-gold to-brand-gold-dark flex items-center justify-center">
                <Crown className="w-5 h-5 text-brand-navy" />
              </div>
              <div>
                <span className="font-display text-lg tracking-wider text-white block leading-tight">ARJUN <span className="text-brand-gold">ARCHITECTS</span></span>
                <span className="text-[10px] tracking-[0.2em] text-brand-gold/60 uppercase">We Build Your Dream</span>
              </div>
            </div>
            <p className="text-brand-silver/50 text-sm leading-relaxed">Architectural & interior design firm based in Kollegala, Karnataka. Rated 5.0 by our clients.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm text-brand-silver/60">
              <a href="#about" className="hover:text-brand-gold transition-colors">About</a>
              <a href="#services" className="hover:text-brand-gold transition-colors">Services</a>
              <a href="#projects" className="hover:text-brand-gold transition-colors">Projects</a>
              <a href="#contact" className="hover:text-brand-gold transition-colors">Contact</a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-brand-silver/60">
              <span>1/276, Peace Park Road, Kollegala</span>
              <a href="tel:+919113225921" className="hover:text-brand-gold transition-colors">091132 25921</a>
              <span>Mon–Sat: 9 AM – 8 PM</span>
            </div>
          </div>
        </div>
      </div>

      <div ref={creditRef} className="relative border-t border-brand-gold/10/40">
        <div className="foot-line absolute top-0 left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-brand-gold to-transparent w-3/4 max-w-xs origin-center" />
        <div className="max-w-7xl mx-auto px-6 py-5 text-center">
          <p className="relative inline-flex items-center gap-2">
            <motion.span className="foot-star inline-block text-brand-gold/40 text-[10px]"
              whileHover={{ scale: 1.8, rotate: 180, color: "#D4AF37" }} transition={{ type: "spring", stiffness: 400 }}>
              ✦
            </motion.span>
            <span className="foot-text text-[11px] tracking-[0.25em] uppercase text-brand-silver/60">
              Designed by{" "}
              <motion.span
                className="relative font-semibold bg-gradient-to-r from-brand-gold via-brand-silver to-brand-gold bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift inline-block"
                whileHover={{ scale: 1.15 }}
                transition={{ type: "spring", stiffness: 400, damping: 8 }}
              >
                WEBEE DEVELOPERS
              </motion.span>
            </span>
            <motion.span className="foot-star inline-block text-brand-gold/40 text-[10px]"
              whileHover={{ scale: 1.8, rotate: -180, color: "#D4AF37" }} transition={{ type: "spring", stiffness: 400 }}>
              ✦
            </motion.span>
          </p>
        </div>
      </div>
    </footer>
  )
}
