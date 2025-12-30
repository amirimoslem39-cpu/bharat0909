"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Globe, Bot, Code, Palette, Video, LayoutDashboard, Trash2, Plus, Edit2 } from "lucide-react"
import { useData } from "./data-context"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Bot,
  Code,
  Palette,
  Video,
  LayoutDashboard,
}

const iconOptions = ["Globe", "Bot", "Code", "Palette", "Video", "LayoutDashboard"]

interface ServicesSectionProps {
  onActivateControl: () => void
  controlMode: boolean
}

export function ServicesSection({ onActivateControl, controlMode }: ServicesSectionProps) {
  const { services, addService, updateService, removeService } = useData()
  const [isVisible, setIsVisible] = useState(false)
  const [tapCount, setTapCount] = useState(0)
  const [editingService, setEditingService] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const tapTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleServiceTap = () => {
    if (controlMode) return

    setTapCount((prev) => prev + 1)

    if (tapTimeoutRef.current) {
      clearTimeout(tapTimeoutRef.current)
    }

    tapTimeoutRef.current = setTimeout(() => {
      setTapCount(0)
    }, 2000)

    if (tapCount >= 4) {
      onActivateControl()
      setTapCount(0)
    }
  }

  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName] || Globe
    return IconComponent
  }

  return (
    <section ref={sectionRef} id="services" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          <span className="text-gradient">Services</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-sm">All services are provided ethically & legally</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = getIcon(service.icon)
            return (
              <div
                key={service.id}
                onClick={handleServiceTap}
                className={`glass rounded-2xl p-6 cursor-pointer transition-all duration-700 transform hover:scale-105 hover:border-neon-cyan/30 hover:shadow-lg hover:shadow-neon-cyan/10 relative group ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {controlMode && (
                  <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setEditingService(service.id)
                      }}
                      className="p-1.5 bg-neon-cyan/20 hover:bg-neon-cyan/40 rounded-lg text-neon-cyan transition-all"
                      title="Edit service"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        removeService(service.id)
                      }}
                      className="p-1.5 bg-red-500/20 hover:bg-red-500/40 rounded-lg text-red-500 transition-all"
                      title="Remove service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <IconComponent className="w-10 h-10 text-neon-cyan mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </div>
            )
          })}
        </div>

        {controlMode && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() =>
                addService({
                  id: Date.now().toString(),
                  icon: "Globe",
                  title: "New Service",
                  description: "Service description",
                })
              }
              className="px-4 py-2 glass glass-hover rounded-lg text-neon-cyan flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Service
            </button>
          </div>
        )}
      </div>

      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="glass rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-foreground mb-4">Edit Service</h3>

            {services
              .filter((s) => s.id === editingService)
              .map((service) => (
                <div key={service.id} className="space-y-4">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Title</label>
                    <input
                      type="text"
                      value={service.title}
                      onChange={(e) => updateService(service.id, { title: e.target.value })}
                      className="w-full px-4 py-3 bg-muted rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Description</label>
                    <textarea
                      value={service.description}
                      onChange={(e) => updateService(service.id, { description: e.target.value })}
                      className="w-full px-4 py-3 bg-muted rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan resize-none"
                      rows={3}
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Icon</label>
                    <select
                      value={service.icon}
                      onChange={(e) => updateService(service.id, { icon: e.target.value })}
                      className="w-full px-4 py-3 bg-muted rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan"
                    >
                      {iconOptions.map((icon) => (
                        <option key={icon} value={icon}>
                          {icon}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setEditingService(null)}
                className="flex-1 px-4 py-2 bg-muted rounded-lg text-foreground hover:bg-muted/80 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
