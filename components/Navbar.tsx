"use client"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Crown } from "lucide-react"

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-700", scrolled ? "bg-brand-navy/95 backdrop-blur-xl border-b border-brand-gold/20 shadow-2xl shadow-black/20" : "bg-transparent")}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-gold to-brand-gold-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Crown className="w-5 h-5 text-brand-navy" />
          </div>
          <div>
            <span className="font-display text-lg tracking-wider text-white block leading-tight">
              ARJUN <span className="text-brand-gold">ARCHITECTS</span>
            </span>
            <span className="text-[10px] tracking-[0.2em] text-brand-gold/60 uppercase hidden sm:block">We Build Your Dream</span>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="relative text-sm tracking-widest uppercase text-brand-silver hover:text-brand-gold transition-colors duration-300 py-1">
              {l.label}
              <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-gold scale-x-0 hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
          <a href="#contact" className="relative text-sm tracking-widest uppercase bg-brand-gold text-brand-navy px-6 py-2.5 rounded font-bold overflow-hidden group hover:bg-brand-gold-light transition-colors duration-300">
            Get a Quote
          </a>
        </nav>
        <button className="lg:hidden text-white" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-brand-navy/98 backdrop-blur-xl border-t border-brand-gold/20 overflow-hidden">
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map(l => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm tracking-widest uppercase text-brand-silver hover:text-brand-gold transition-colors py-2">{l.label}</a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="text-sm tracking-widest uppercase bg-brand-gold text-brand-navy px-6 py-3 rounded font-bold text-center hover:bg-brand-gold-light transition-colors mt-2">Get a Quote</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
