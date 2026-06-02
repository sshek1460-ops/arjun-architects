"use client"
import { useRef, useEffect, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const categories = ["All", "Residential", "Commercial", "Interiors"]

const projects = [
  { title: "Modern Villa", category: "Residential", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80" },
  { title: "Urban Apartment", category: "Residential", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80" },
  { title: "Office Complex", category: "Commercial", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80" },
  { title: "Retail Space", category: "Commercial", img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80" },
  { title: "Luxury Interior", category: "Interiors", img: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80" },
  { title: "Kitchen Design", category: "Interiors", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80" },
]

export default function ProjectGallery() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState("All")
  const [selected, setSelected] = useState<null | typeof projects[0]>(null)

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    gsap.fromTo(".proj-title", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" } })
  }, { scope: ref })

  useEffect(() => {
    const h = () => ScrollTrigger.refresh()
    window.addEventListener("load", h); window.addEventListener("resize", h)
    return () => { window.removeEventListener("load", h); window.removeEventListener("resize", h) }
  }, [])

  useEffect(() => { ScrollTrigger.refresh() }, [active])

  const filtered = active === "All" ? projects : projects.filter(p => p.category === active)

  return (
    <section ref={ref} id="projects" className="py-24 md:py-32 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <span className="proj-title text-xs tracking-[0.2em] uppercase text-brand-gold font-semibold">Portfolio</span>
          <h2 className="proj-title font-display text-4xl md:text-5xl text-brand-navy">Our{" "}<span className="text-brand-gold">Projects</span></h2>
        </div>
        <div className="flex justify-center gap-3 mb-10">
          {categories.map(c => (
            <button key={c} onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-xs tracking-widest uppercase font-semibold transition-all ${active === c ? "bg-brand-gold text-brand-navy" : "bg-brand-silver text-brand-navy/60 hover:bg-brand-silver-dark"}`}>
              {c}
            </button>
          ))}
        </div>
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map(p => (
              <motion.div key={p.title} layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform duration-300"
                onClick={() => setSelected(p)}
                whileHover={{ y: -4 }}>
                <Image src={p.img} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-white font-semibold">{p.title}</div>
                  <div className="text-brand-gold text-xs tracking-widest uppercase">{p.category}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-brand-navy/90 backdrop-blur-md flex items-center justify-center p-6" onClick={() => setSelected(null)}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} className="relative max-w-3xl w-full aspect-[4/3] rounded-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
              <Image src={selected.img} alt={selected.title} fill className="object-cover" sizes="100vw" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-brand-navy/80">
                <div className="text-white text-xl font-display">{selected.title}</div>
                <div className="text-brand-gold text-sm">{selected.category}</div>
              </div>
              <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors" onClick={() => setSelected(null)}>
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
