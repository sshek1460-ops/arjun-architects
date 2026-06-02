"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Canvas, useFrame, useThree } from "@react-three/fiber"

gsap.registerPlugin(ScrollTrigger)

function RotatingCube() {
  const mesh = useRef<any>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })

  useFrame((_, delta) => {
    if (!mesh.current) return
    current.current.x += (target.current.x - current.current.x) * delta * 4
    current.current.y += (target.current.y - current.current.y) * delta * 4
    mesh.current.rotation.x = current.current.y
    mesh.current.rotation.y = current.current.x
  })

  return (
    <group
      onPointerMove={(e) => {
        target.current.x = e.pointer.x * Math.PI * 0.8
        target.current.y = e.pointer.y * Math.PI * 0.4
      }}
    >
      <mesh ref={mesh}>
        <boxGeometry args={[2, 2, 2]} />
        <meshPhysicalMaterial color="#0B1D3A" metalness={0.3} roughness={0.4} transparent opacity={0.85} />
      </mesh>
      <mesh>
        <boxGeometry args={[2.15, 2.15, 2.15]} />
        <meshBasicMaterial color="#D4AF37" wireframe transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshPhysicalMaterial color="#D4AF37" metalness={0.6} roughness={0.2} transparent opacity={0.15} />
      </mesh>
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#D4AF37" />
      <directionalLight position={[-3, -2, -4]} intensity={0.8} color="#0B1D3A" />
      <ambientLight intensity={0.4} />
    </group>
  )
}

export default function ThreeGlance() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".glance", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top bottom-=80" } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-24 md:py-32 relative bg-brand-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 space-y-4">
          <span className="glance text-xs tracking-[0.2em] uppercase text-brand-gold font-semibold">A Glimpse in 3D</span>
          <h2 className="glance font-display text-4xl md:text-5xl text-white">
            See Your Vision{" "}<span className="text-brand-gold">Take Shape</span>
          </h2>
          <p className="glance text-brand-silver/60 max-w-xl mx-auto">A rotating preview of our architectural approach — golden frames on deep blue, precision in every angle.</p>
        </div>
      </div>
      <div className="relative max-w-md mx-auto aspect-square">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} className="rounded-2xl border border-brand-gold/10 bg-brand-charcoal">
          <RotatingCube />
        </Canvas>
      </div>
      <p className="glance text-center text-brand-silver/40 text-xs mt-6 tracking-wider">Move your cursor over the cube · Three.js</p>
    </section>
  )
}
