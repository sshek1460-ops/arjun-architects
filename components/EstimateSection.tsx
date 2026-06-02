"use client"
import { useRef, useEffect, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { Calculator, IndianRupee } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const rates = {
  Modern: { base: 1650, premium: 2200 },
  Traditional: { base: 1450, premium: 1950 },
  Luxury: { base: 2500, premium: 4000 },
}

export default function EstimateSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [plot, setPlot] = useState(1200)
  const [floors, setFloors] = useState(1)
  const [style, setStyle] = useState<"Modern" | "Traditional" | "Luxury">("Modern")

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    gsap.fromTo(".est-title", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" } })
    gsap.fromTo(".est-controls", { x: -80, opacity: 0 }, { x: 0, opacity: 1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 25%", scrub: 1 } })
    gsap.fromTo(".est-result", { x: 80, opacity: 0, scale: 0.95 }, { x: 0, opacity: 1, scale: 1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 25%", scrub: 1 } })
  }, { scope: ref })

  useEffect(() => {
    const h = () => ScrollTrigger.refresh()
    window.addEventListener("load", h); window.addEventListener("resize", h)
    return () => { window.removeEventListener("load", h); window.removeEventListener("resize", h) }
  }, [])

  const r = rates[style]
  const totalSqft = plot * floors
  const low = totalSqft * r.base
  const high = totalSqft * r.premium

  return (
    <section ref={ref} className="py-24 md:py-32 relative bg-brand-charcoal">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal via-brand-navy/5 to-brand-charcoal pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <span className="est-title text-xs tracking-[0.2em] uppercase text-brand-gold font-semibold">Estimate</span>
          <h2 className="est-title font-display text-4xl md:text-5xl text-white">Instant{" "}<span className="text-brand-gold">Cost Estimate</span></h2>
          <p className="text-brand-silver/60 max-w-xl mx-auto">Get a rough estimate for your project in seconds. Adjust the sliders and see the price range update live.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto items-start">
          <div className="est-controls space-y-6 bg-brand-navy/40 border border-brand-silver/10 rounded-2xl p-8">
            <div>
              <label className="text-sm text-brand-silver/80 mb-2 block">Plot Size: <strong className="text-brand-gold">{plot} sq.ft</strong></label>
              <input type="range" min={600} max={5000} step={100} value={plot} onChange={e => setPlot(Number(e.target.value))}
                className="w-full accent-brand-gold h-2 rounded-full appearance-none bg-brand-silver/20 cursor-pointer" />
              <div className="flex justify-between text-xs text-brand-silver/40 mt-1"><span>600</span><span>5000</span></div>
            </div>
            <div>
              <label className="text-sm text-brand-silver/80 mb-2 block">Floors: <strong className="text-brand-gold">{floors}</strong></label>
              <input type="range" min={1} max={5} step={1} value={floors} onChange={e => setFloors(Number(e.target.value))}
                className="w-full accent-brand-gold h-2 rounded-full appearance-none bg-brand-silver/20 cursor-pointer" />
              <div className="flex justify-between text-xs text-brand-silver/40 mt-1"><span>1</span><span>5</span></div>
            </div>
            <div>
              <label className="text-sm text-brand-silver/80 mb-2 block">Architectural Style</label>
              <div className="grid grid-cols-3 gap-2">
                {(["Modern", "Traditional", "Luxury"] as const).map(s => (
                  <button key={s} onClick={() => setStyle(s)}
                    className={`py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${style === s ? "bg-brand-gold text-brand-navy" : "bg-brand-silver/10 text-brand-silver/60 hover:bg-brand-silver/20"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="est-result bg-brand-navy/40 border border-brand-gold/20 rounded-2xl p-8 text-center">
            <div className="flex items-center justify-center gap-2 text-brand-gold mb-2"><Calculator className="w-5 h-5" /><span className="text-xs tracking-widest uppercase font-semibold">Estimated Range</span></div>
            <div className="font-display text-3xl md:text-4xl text-white mb-2">
              <span className="text-brand-gold">₹{(low / 100000).toFixed(1)}L</span>
              <span className="text-brand-silver/40 mx-2">—</span>
              <span className="text-brand-gold">₹{(high / 100000).toFixed(1)}L</span>
            </div>
            <p className="text-brand-silver/50 text-xs">For {totalSqft.toLocaleString()} sq.ft total built-up area</p>
            <div className="border-t border-brand-silver/10 mt-6 pt-6">
              <a href="#contact" className="inline-flex items-center gap-2 bg-brand-gold text-brand-navy px-6 py-3 rounded-lg font-bold text-sm hover:bg-brand-gold-light transition-colors">
                <IndianRupee className="w-4 h-4" /> Get Detailed Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
