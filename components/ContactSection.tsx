"use client"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { MapPin, Phone, Clock, Send, MessageCircle } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const WHATSAPP_NUMBER = "919113225921"

function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".con", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top bottom-=80" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const fd = new FormData(e.target as HTMLFormElement)
    const name = fd.get("name") as string
    const phone = fd.get("phone") as string
    const service = fd.get("service") as string
    const message = fd.get("message") as string
    const msg = [
      "🏗️ *New Project Inquiry*",
      `👤 *Name:* ${name}`,
      `📞 *Phone:* ${phone}`,
      `🏠 *Service:* ${service}`,
      ...(message ? [`📝 *Message:* ${message}`] : []),
    ].join("\n")
    setSubmitted(true)
    window.open(waLink(msg), "_blank")
  }

  return (
    <section ref={ref} id="contact" className="py-24 md:py-32 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs tracking-[0.2em] uppercase text-brand-gold font-semibold">Contact</span>
          <h2 className="font-display text-4xl md:text-5xl text-brand-navy">
            Start Your{" "}<span className="text-brand-gold">Project</span>
          </h2>
          <p className="text-brand-navy/50 max-w-xl mx-auto">Reach out for a free consultation. We&apos;ll turn your vision into reality.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6">
            <motion.div className="con flex items-start gap-4 group" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold/20 group-hover:scale-110 transition-all duration-300">
                <MapPin className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <h4 className="text-brand-navy font-semibold mb-1">Office</h4>
                <p className="text-brand-navy/60 text-sm">1/276, Peace Park Road, near Bank of Baroda,<br />Kollegala, Karnataka 571440</p>
              </div>
            </motion.div>
            <motion.div className="con flex items-start gap-4 group" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold/20 group-hover:scale-110 transition-all duration-300">
                <Phone className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <h4 className="text-brand-navy font-semibold mb-1">Phone</h4>
                <p className="text-brand-navy/60 text-sm">091132 25921</p>
              </div>
            </motion.div>
            <motion.div className="con flex items-start gap-4 group" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold/20 group-hover:scale-110 transition-all duration-300">
                <Clock className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <h4 className="text-brand-navy font-semibold mb-1">Hours</h4>
                <p className="text-brand-navy/60 text-sm">Mon–Sat: 9 AM – 8 PM<br />Sunday: By appointment</p>
              </div>
            </motion.div>
            <motion.a href={waLink("Hi Arjun Architects! I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer"
              className="con inline-flex items-center gap-3 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 px-6 py-3 rounded-xl hover:bg-[#25D366]/20 hover:border-[#25D366]/30 transition-all mt-4"
              whileHover={{ scale: 1.02, x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
              <MessageCircle className="w-5 h-5" />
              <span className="font-semibold">Chat on WhatsApp</span>
            </motion.a>
          </div>
          <form onSubmit={handleSubmit} className="con space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" name="name" placeholder="Your Name" required
                className="w-full bg-brand-silver border border-brand-silver-dark rounded-lg px-4 py-3 text-sm text-brand-navy placeholder-brand-navy/40 focus:outline-none focus:border-brand-gold/50 focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.1)] transition-all" />
              <input type="tel" name="phone" placeholder="Phone Number" required
                className="w-full bg-brand-silver border border-brand-silver-dark rounded-lg px-4 py-3 text-sm text-brand-navy placeholder-brand-navy/40 focus:outline-none focus:border-brand-gold/50 focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.1)] transition-all" />
            </div>
            <select name="service" required className="w-full bg-brand-silver border border-brand-silver-dark rounded-lg px-4 py-3 text-sm text-brand-navy/60 focus:outline-none focus:border-brand-gold/50 transition-all">
              <option value="">Select Service</option>
              <option value="Architectural Design">Architectural Design</option>
              <option value="Residential Construction">Residential Construction</option>
              <option value="3D Visualization">3D Visualization</option>
              <option value="Interior Design">Interior Design</option>
              <option value="Project Management">Project Management</option>
            </select>
            <textarea name="message" rows={3} placeholder="Tell us about your project (plot size, location, requirements...)" className="w-full bg-brand-silver border border-brand-silver-dark rounded-lg px-4 py-3 text-sm text-brand-navy placeholder-brand-navy/40 focus:outline-none focus:border-brand-gold/50 focus:shadow-[0_0_20px_-5px_rgba(212,175,55,0.1)] transition-all resize-none" />
            <motion.button type="submit" className="w-full flex items-center justify-center gap-2 bg-brand-gold text-brand-navy py-3.5 rounded-lg font-bold hover:bg-brand-gold-light transition-colors"
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              {submitted ? "✅ Sent! Check WhatsApp" : "Send Inquiry"}
              <Send className="w-4 h-4" />
            </motion.button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div className="con rounded-2xl overflow-hidden border border-brand-silver-dark shadow-lg">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3896.8!2d77.2!3d12.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDI0JzAwLjAiTiA3N8KwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1" width="100%" height="300" loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ border: 0 }} title="Arjun Architects Location" />
        </div>
      </div>
    </section>
  )
}
