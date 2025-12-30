"use client"

import { useEffect, useRef, useState } from "react"

const aboutData = [
  { label: "Age", value: "16", icon: "🎂" },
  { label: "Height", value: "6 Feet", icon: "📏" },
  { label: "Location", value: "Punjab, India", icon: "📍" },
  { label: "Education", value: "Class +2", icon: "🎓" },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
          <span className="text-gradient">About Me</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutData.map((item, index) => (
            <div
              key={item.label}
              className={`glass glass-hover rounded-2xl p-6 text-center transition-all duration-700 transform ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-muted-foreground text-sm uppercase tracking-wider mb-2">{item.label}</h3>
              <p className="text-xl font-semibold text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
