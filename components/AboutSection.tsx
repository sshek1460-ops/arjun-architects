"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".abt", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top bottom-=80" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="about" className="py-24 md:py-32 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="abt relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80" alt="Architecture office" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/20 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-36 h-36 rounded-2xl border border-brand-gold/30 bg-white shadow-xl flex items-center justify-center">
              <div className="text-center">
                <div className="font-display text-3xl text-brand-gold">20+</div>
                <div className="text-[10px] text-brand-navy/60 tracking-wider uppercase font-semibold">Years Exp.</div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <span className="abt inline-block text-xs tracking-[0.2em] uppercase text-brand-gold font-semibold">About Us</span>
            <h2 className="abt font-display text-4xl md:text-5xl text-brand-navy leading-tight">
              Crafting Spaces<br />
              <span className="text-brand-gold">That Tell Your Story</span>
            </h2>
            <p className="abt text-brand-navy/70 leading-relaxed text-lg">
              At <strong>Arjun Architects</strong>, we believe every structure should be a reflection of the people who inhabit it. Led by <strong>Nagarjun</strong> with over two decades of experience, our firm has grown into one of Kollegala&apos;s most trusted names in architectural design and construction.
            </p>
            <p className="abt text-brand-navy/70 leading-relaxed">
              Alongside our dedicated team including <strong>Dinesh</strong>, we bring together creativity, technical precision, and genuine care for every project — from cozy family homes to ambitious commercial spaces. Our process is collaborative: we listen, we design, we build — and we don&apos;t rest until you&apos;re home.
            </p>
            <p className="abt text-brand-navy/70 leading-relaxed">
              Rated <strong className="text-brand-gold">5.0 ★</strong> by 19+ happy clients. Licensed, insured, and LGBTQ+ friendly.
            </p>
            <div className="abt grid grid-cols-3 gap-4 pt-2">
              {[
                { value: "19+", label: "Projects Done" },
                { value: "5.0", label: "Google Rating" },
                { value: "100%", label: "Client Sat." },
              ].map(s => (
                <div key={s.label} className="bg-brand-silver rounded-xl p-4 text-center">
                  <div className="font-display text-2xl text-brand-navy">{s.value}</div>
                  <div className="text-xs text-brand-navy/50">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
