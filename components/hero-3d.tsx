"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Environment, Float } from "@react-three/drei"
import type * as THREE from "three"
import { Button } from "@/components/ui/button"
import { ArrowRight, Linkedin, Mail, Phone } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/i18n"

function RotatingShape() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={2}>
        <icosahedronGeometry args={[1, 4]} />
        <meshPhongMaterial color="#a855f7" emissive="#7c3aed" shininess={100} wireframe={false} />
      </mesh>
    </Float>
  )
}

function Scene3D() {
  return (
    <Canvas className="w-full h-full">
      <PerspectiveCamera makeDefault position={[0, 0, 3]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, 10]} intensity={0.5} color="#a855f7" />
      <RotatingShape />
      <Environment preset="city" />
      <OrbitControls autoRotate autoRotateSpeed={4} enableZoom={false} />
    </Canvas>
  )
}

export function Hero3D() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 -z-10">
        <Scene3D />
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/80 -z-5" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl w-full px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent p-1 shadow-lg shadow-primary/50">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">TL</span>
              </div>
            </div>
          </div>

          {/* Main heading */}
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">{t.hero.title}</h1>
            <p className="text-lg sm:text-xl text-muted-foreground text-balance">{t.hero.subtitle}</p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2">
              {t.hero.viewWork}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              {t.hero.getInTouch}
            </Button>
          </div>

          {/* Contact info */}
          <div className="flex flex-col sm:flex-row gap-6 pt-4 text-sm">
            <a
              href="tel:+84123456789"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>+84 (123) 456-789</span>
            </a>
            <a
              href="mailto:lam@example.com"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>lam@example.com</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
