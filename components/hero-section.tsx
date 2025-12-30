"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { useData } from "@/components/data-context"
import { Edit2 } from "lucide-react"

interface HeroSectionProps {
  controlMode?: boolean
}

export function HeroSection({ controlMode = false }: HeroSectionProps) {
  const { profileImage, setProfileImage } = useData()
  const [displayedTitle, setDisplayedTitle] = useState("")
  const [displayedSubtitle, setDisplayedSubtitle] = useState("")
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [showImageEditor, setShowImageEditor] = useState(false)
  const [newImageUrl, setNewImageUrl] = useState(profileImage)

  const title = "WELCOME TO MIKEY PRIME WORLD"
  const subtitle = "Where Code, Creativity & Control Meet"

  useEffect(() => {
    let titleIndex = 0
    const titleInterval = setInterval(() => {
      if (titleIndex <= title.length) {
        setDisplayedTitle(title.slice(0, titleIndex))
        titleIndex++
      } else {
        clearInterval(titleInterval)
        setShowSubtitle(true)
      }
    }, 50)

    return () => clearInterval(titleInterval)
  }, [])

  useEffect(() => {
    if (!showSubtitle) return

    let subtitleIndex = 0
    const subtitleInterval = setInterval(() => {
      if (subtitleIndex <= subtitle.length) {
        setDisplayedSubtitle(subtitle.slice(0, subtitleIndex))
        subtitleIndex++
      } else {
        clearInterval(subtitleInterval)
      }
    }, 40)

    return () => clearInterval(subtitleInterval)
  }, [showSubtitle])

  useEffect(() => {
    setNewImageUrl(profileImage)
  }, [profileImage])

  const handleSaveImage = () => {
    if (newImageUrl.trim()) {
      setProfileImage(newImageUrl.trim())
      setShowImageEditor(false)
    }
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
          <span className="text-gradient">{displayedTitle}</span>
          <span className="animate-pulse text-neon-cyan">|</span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 h-8">{displayedSubtitle}</p>

        <div className="relative inline-block mb-8 group">
          <div
            className={`absolute -inset-2 rounded-full neon-glow animate-pulse transition-opacity duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          />
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-neon-cyan animate-float">
            <Image
              src={profileImage || "/placeholder.svg"}
              alt="Bharat Sharma"
              fill
              className="object-cover"
              onLoad={() => setImageLoaded(true)}
              crossOrigin="anonymous"
            />
          </div>

          {controlMode && (
            <button
              onClick={() => setShowImageEditor(true)}
              className="absolute bottom-2 right-2 p-2 bg-neon-cyan rounded-full text-black hover:scale-110 transition-transform z-10"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          )}
        </div>

        <p className="text-muted-foreground text-sm sm:text-base italic">{'"Just a normal BGMI player, not a pro"'}</p>
      </div>

      {showImageEditor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="glass rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-foreground mb-4">Edit Profile Image</h3>

            <div className="mb-4">
              <label className="block text-sm text-muted-foreground mb-2">Image URL</label>
              <input
                type="text"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                className="w-full px-4 py-3 bg-muted rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan"
                placeholder="Enter image URL"
              />
            </div>

            {newImageUrl && (
              <div className="mb-4 flex justify-center">
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-neon-cyan">
                  <Image
                    src={newImageUrl || "/placeholder.svg"}
                    alt="Preview"
                    fill
                    className="object-cover"
                    crossOrigin="anonymous"
                  />
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setShowImageEditor(false)}
                className="flex-1 px-4 py-2 bg-muted rounded-lg text-foreground hover:bg-muted/80 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveImage}
                className="flex-1 px-4 py-2 bg-neon-cyan text-black font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}
