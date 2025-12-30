"use client"

import { useEffect, useRef, useState } from "react"
import { useData } from "./data-context"
import { Trash2, Plus } from "lucide-react"

interface SkillsSectionProps {
  onActivateControl: () => void
  controlMode: boolean
}

export function SkillsSection({ onActivateControl, controlMode }: SkillsSectionProps) {
  const { skills, updateSkill, addSkill, removeSkill } = useData()
  const [isVisible, setIsVisible] = useState(false)
  const [tapCount, setTapCount] = useState(0)
  const [editingSkill, setEditingSkill] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const tapTimeoutRef = useRef<NodeJS.Timeout>()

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

  const handleSkillTap = () => {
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

  return (
    <section ref={sectionRef} id="skills" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
          <span className="text-gradient">Skills</span>
        </h2>

        <div className="space-y-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`transition-all duration-700 transform ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={handleSkillTap}
            >
              <div className="flex justify-between items-center mb-2">
                {controlMode && editingSkill === skill.name ? (
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => updateSkill(skill.name, { name: e.target.value })}
                    onBlur={() => setEditingSkill(null)}
                    className="bg-transparent border-b border-neon-cyan text-foreground focus:outline-none"
                    autoFocus
                  />
                ) : (
                  <span
                    className="text-foreground font-medium cursor-pointer"
                    onClick={() => controlMode && setEditingSkill(skill.name)}
                  >
                    {skill.name}
                  </span>
                )}
                <div className="flex items-center gap-3">
                  <span className="text-neon-cyan font-mono">{skill.percentage}%</span>
                  {controlMode && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        removeSkill(skill.name)
                      }}
                      className="p-1.5 bg-red-500/20 hover:bg-red-500/40 rounded-lg text-red-500 hover:text-red-400 transition-all"
                      title="Remove skill"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: isVisible ? `${skill.percentage}%` : "0%",
                    background: `linear-gradient(90deg, #00f0ff 0%, #a855f7 100%)`,
                    boxShadow: isVisible ? "0 0 10px rgba(0, 240, 255, 0.5)" : "none",
                  }}
                />
              </div>
              {controlMode && (
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={skill.percentage}
                  onChange={(e) =>
                    updateSkill(skill.name, {
                      percentage: Number.parseInt(e.target.value),
                    })
                  }
                  className="w-full mt-2 accent-neon-cyan"
                />
              )}
            </div>
          ))}
        </div>

        {controlMode && (
          <button
            onClick={() => addSkill({ name: "New Skill", percentage: 50 })}
            className="mt-6 px-4 py-2 glass glass-hover rounded-lg text-neon-cyan flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Skill
          </button>
        )}
      </div>
    </section>
  )
}
