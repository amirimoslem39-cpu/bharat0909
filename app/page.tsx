"use client"

import { useState } from "react"
import { AnimatedBackground } from "@/components/animated-background"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ServicesSection } from "@/components/services-section"
import { MusicSection } from "@/components/music-section"
import { BgmiSection } from "@/components/bgmi-section"
import { SocialLinks } from "@/components/social-links"
import { Footer } from "@/components/footer"
import { ControlMode } from "@/components/control-mode"
import { DataProvider } from "@/components/data-context"

export default function Home() {
  const [controlMode, setControlMode] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)

  return (
    <DataProvider>
      <main className="relative min-h-screen overflow-x-hidden">
        <AnimatedBackground />

        <div className="relative z-10">
          <HeroSection controlMode={controlMode} />
          <AboutSection />
          <SkillsSection onActivateControl={() => setShowPasswordModal(true)} controlMode={controlMode} />
          <ServicesSection onActivateControl={() => setShowPasswordModal(true)} controlMode={controlMode} />
          <MusicSection controlMode={controlMode} />
          <BgmiSection />
          <SocialLinks />
          <Footer />
        </div>

        {showPasswordModal && (
          <ControlMode
            onClose={() => setShowPasswordModal(false)}
            onSuccess={() => {
              setControlMode(true)
              setShowPasswordModal(false)
            }}
          />
        )}

        {controlMode && (
          <div className="fixed bottom-4 right-4 z-50 px-4 py-2 glass rounded-full text-neon-cyan text-sm neon-text">
            Control Mode Active
          </div>
        )}
      </main>
    </DataProvider>
  )
}
