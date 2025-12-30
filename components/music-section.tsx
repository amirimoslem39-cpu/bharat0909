"use client"

import type React from "react"

import { useState, useRef, useEffect, useCallback } from "react"
import Image from "next/image"
import { Play, Pause, Plus, Trash2, Edit2, X } from "lucide-react"
import { useData } from "./data-context"

interface MusicSectionProps {
  controlMode: boolean
}

interface Lyric {
  startTime: number
  endTime: number
  text: string
}

export function MusicSection({ controlMode }: MusicSectionProps) {
  const { songs, addSong, updateSong, removeSong } = useData()
  const [currentSong, setCurrentSong] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [lyrics, setLyrics] = useState<Lyric[]>([])
  const [currentLyricIndex, setCurrentLyricIndex] = useState(-1)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingSong, setEditingSong] = useState<number | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const lyricsContainerRef = useRef<HTMLDivElement>(null)

  const parseVTT = useCallback(async (vttUrl: string) => {
    try {
      const response = await fetch(vttUrl)
      const text = await response.text()
      const lines = text.split("\n")
      const parsedLyrics: Lyric[] = []

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim()
        if (line.includes("-->")) {
          const [startStr, endStr] = line.split("-->")
          const startTime = parseTimeToSeconds(startStr.trim())
          const endTime = parseTimeToSeconds(endStr.trim())
          const textLine = lines[i + 1]?.trim() || ""
          if (textLine && !textLine.includes("-->")) {
            parsedLyrics.push({ startTime, endTime, text: textLine })
          }
        }
      }

      setLyrics(parsedLyrics)
    } catch (error) {
      console.error("Error parsing VTT:", error)
      setLyrics([])
    }
  }, [])

  const parseTimeToSeconds = (timeStr: string): number => {
    const parts = timeStr.split(":")
    if (parts.length === 3) {
      const [hours, minutes, secondsMs] = parts
      const [seconds, ms] = secondsMs.split(".")
      return (
        Number.parseInt(hours) * 3600 +
        Number.parseInt(minutes) * 60 +
        Number.parseInt(seconds) +
        Number.parseInt(ms || "0") / 1000
      )
    } else if (parts.length === 2) {
      const [minutes, secondsMs] = parts
      const [seconds, ms] = secondsMs.split(".")
      return Number.parseInt(minutes) * 60 + Number.parseInt(seconds) + Number.parseInt(ms || "0") / 1000
    }
    return 0
  }

  const formatTime = (time: number): string => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  useEffect(() => {
    if (currentSong !== null && songs[currentSong]?.lyricsUrl) {
      parseVTT(songs[currentSong].lyricsUrl)
    }
  }, [currentSong, songs, parseVTT])

  useEffect(() => {
    const newIndex = lyrics.findIndex((lyric) => currentTime >= lyric.startTime && currentTime < lyric.endTime)
    if (newIndex !== currentLyricIndex) {
      setCurrentLyricIndex(newIndex)
    }
  }, [currentTime, lyrics, currentLyricIndex])

  useEffect(() => {
    if (lyricsContainerRef.current && currentLyricIndex >= 0) {
      const lyricElement = lyricsContainerRef.current.children[currentLyricIndex] as HTMLElement
      if (lyricElement) {
        lyricElement.scrollIntoView({ behavior: "smooth", block: "center" })
      }
    }
  }, [currentLyricIndex])

  const handleSongClick = (index: number) => {
    if (currentSong === index) {
      if (isPlaying) {
        audioRef.current?.pause()
        setIsPlaying(false)
      } else {
        audioRef.current?.play()
        setIsPlaying(true)
      }
    } else {
      setCurrentSong(index)
      setIsPlaying(true)
      setCurrentTime(0)
      setTimeout(() => {
        audioRef.current?.play()
      }, 100)
    }
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number.parseFloat(e.target.value)
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  return (
    <section id="music" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
          <span className="text-gradient">My Fav Songs</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
          {songs.map((song, index) => (
            <div
              key={song.id}
              onClick={() => !controlMode && handleSongClick(index)}
              className={`relative aspect-square rounded-xl overflow-hidden cursor-pointer transition-all duration-300 group ${
                currentSong === index ? "ring-2 ring-neon-cyan neon-glow" : "hover:scale-105"
              }`}
            >
              <Image
                src={song.coverUrl || "/placeholder.svg"}
                alt={song.name}
                fill
                className="object-cover"
                crossOrigin="anonymous"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                {currentSong === index && isPlaying ? (
                  <Pause className="w-10 h-10 text-white" />
                ) : (
                  <Play className="w-10 h-10 text-white" />
                )}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-sm font-medium truncate">{song.name}</p>
              </div>
              {controlMode && (
                <div className="absolute top-2 right-2 flex gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setEditingSong(index)
                    }}
                    className="p-1 bg-black/70 rounded-full hover:bg-neon-cyan/50"
                  >
                    <Edit2 className="w-4 h-4 text-white" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      removeSong(song.id)
                    }}
                    className="p-1 bg-black/70 rounded-full hover:bg-red-500/50"
                  >
                    <Trash2 className="w-4 h-4 text-white" />
                  </button>
                </div>
              )}
            </div>
          ))}
          {controlMode && (
            <div
              onClick={() => setShowAddModal(true)}
              className="aspect-square rounded-xl border-2 border-dashed border-muted-foreground/30 flex items-center justify-center cursor-pointer hover:border-neon-cyan transition-colors"
            >
              <Plus className="w-10 h-10 text-muted-foreground" />
            </div>
          )}
        </div>

        {currentSong !== null && (
          <>
            <audio
              ref={audioRef}
              src={songs[currentSong]?.audioUrl}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={() => setIsPlaying(false)}
              crossOrigin="anonymous"
            />

            <div className="glass rounded-2xl p-6 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={songs[currentSong]?.coverUrl || "/placeholder.svg"}
                    alt={songs[currentSong]?.name}
                    fill
                    className="object-cover"
                    crossOrigin="anonymous"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-foreground truncate">{songs[currentSong]?.name}</h3>
                  <p className="text-muted-foreground text-sm">Now Playing</p>
                </div>
                <button
                  onClick={() => handleSongClick(currentSong)}
                  className="p-3 rounded-full glass hover:bg-neon-cyan/20 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 text-neon-cyan" />
                  ) : (
                    <Play className="w-6 h-6 text-neon-cyan" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground font-mono w-10">{formatTime(currentTime)}</span>
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="flex-1 h-1 bg-muted rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-neon-cyan"
                  style={{
                    background: `linear-gradient(to right, #00f0ff ${(currentTime / duration) * 100}%, #1a1a1a ${(currentTime / duration) * 100}%)`,
                  }}
                />
                <span className="text-xs text-muted-foreground font-mono w-10 text-right">{formatTime(duration)}</span>
              </div>
            </div>

            {lyrics.length > 0 && (
              <div className="glass rounded-2xl p-6 max-h-64 overflow-y-auto">
                <h4 className="text-sm text-muted-foreground mb-4 uppercase tracking-wider">Lyrics</h4>
                <div ref={lyricsContainerRef} className="space-y-3">
                  {lyrics.map((lyric, index) => (
                    <p
                      key={index}
                      className={`transition-all duration-300 ${
                        index === currentLyricIndex
                          ? "text-white text-lg font-semibold scale-105 neon-text"
                          : index < currentLyricIndex
                            ? "text-muted-foreground/50 text-sm"
                            : "text-muted-foreground text-sm"
                      }`}
                    >
                      {lyric.text}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {(showAddModal || editingSong !== null) && (
          <SongModal
            song={editingSong !== null ? songs[editingSong] : null}
            onClose={() => {
              setShowAddModal(false)
              setEditingSong(null)
            }}
            onSave={(songData) => {
              if (editingSong !== null) {
                updateSong(songs[editingSong].id, songData)
              } else {
                addSong({
                  id: Date.now().toString(),
                  ...songData,
                })
              }
              setShowAddModal(false)
              setEditingSong(null)
            }}
          />
        )}
      </div>
    </section>
  )
}

interface Song {
  id: string
  name: string
  audioUrl: string
  coverUrl: string
  lyricsUrl: string
}

interface SongModalProps {
  song: Song | null
  onClose: () => void
  onSave: (data: Omit<Song, "id">) => void
}

function SongModal({ song, onClose, onSave }: SongModalProps) {
  const [name, setName] = useState(song?.name || "")
  const [audioUrl, setAudioUrl] = useState(song?.audioUrl || "")
  const [coverUrl, setCoverUrl] = useState(song?.coverUrl || "")
  const [lyricsUrl, setLyricsUrl] = useState(song?.lyricsUrl || "")

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
      <div className="glass rounded-2xl p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-foreground">{song ? "Edit Song" : "Add Song"}</h3>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-full">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Song Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-muted rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan"
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Audio URL</label>
            <input
              type="text"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              className="w-full px-4 py-2 bg-muted rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan"
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Cover Image URL</label>
            <input
              type="text"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              className="w-full px-4 py-2 bg-muted rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan"
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Lyrics URL (WEBVTT)</label>
            <input
              type="text"
              value={lyricsUrl}
              onChange={(e) => setLyricsUrl(e.target.value)}
              className="w-full px-4 py-2 bg-muted rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 glass rounded-lg text-muted-foreground hover:text-foreground transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave({ name, audioUrl, coverUrl, lyricsUrl })}
            className="flex-1 px-4 py-2 bg-neon-cyan text-black font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
