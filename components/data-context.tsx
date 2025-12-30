"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface Skill {
  name: string
  percentage: number
}

interface Song {
  id: string
  name: string
  audioUrl: string
  coverUrl: string
  lyricsUrl: string
}

interface Service {
  id: string
  icon: string
  title: string
  description: string
}

interface DataContextType {
  skills: Skill[]
  songs: Song[]
  services: Service[]
  profileImage: string
  updateSkill: (name: string, data: Partial<Skill>) => void
  addSkill: (skill: Skill) => void
  removeSkill: (name: string) => void
  addSong: (song: Song) => void
  updateSong: (id: string, data: Partial<Song>) => void
  removeSong: (id: string) => void
  addService: (service: Service) => void
  updateService: (id: string, data: Partial<Service>) => void
  removeService: (id: string) => void
  setProfileImage: (url: string) => void
}

const defaultSkills: Skill[] = [
  { name: "Web Development", percentage: 90 },
  { name: "Python", percentage: 85 },
  { name: "Telegram Bots", percentage: 88 },
  { name: "API Development", percentage: 80 },
  { name: "UI/UX Design", percentage: 75 },
  { name: "Video Editing", percentage: 70 },
]

const defaultSongs: Song[] = [
  {
    id: "1",
    name: "Arcade",
    audioUrl: "https://raw.githubusercontent.com/amirimoslem39-cpu/Bharat/main/song1.mp3",
    coverUrl: "/images/cover1.jpeg",
    lyricsUrl: "https://raw.githubusercontent.com/amirimoslem39-cpu/Bharat/main/lyrics1.vtt",
  },
]

const defaultServices: Service[] = [
  {
    id: "1",
    icon: "Globe",
    title: "Custom Websites",
    description: "Modern, responsive websites built to your specifications",
  },
  {
    id: "2",
    icon: "Bot",
    title: "Telegram Bots",
    description: "Automated bots for your Telegram channels and groups",
  },
  {
    id: "3",
    icon: "Code",
    title: "API Development",
    description: "RESTful APIs and backend services",
  },
  {
    id: "4",
    icon: "Palette",
    title: "UI/UX Design",
    description: "Beautiful, intuitive user interfaces",
  },
  {
    id: "5",
    icon: "Video",
    title: "Paid Video Editing",
    description: "Professional video editing services",
  },
  {
    id: "6",
    icon: "LayoutDashboard",
    title: "Dashboards & Panels",
    description: "Admin panels and data dashboards",
  },
]

const defaultProfileImage = "/images/telegram.jpg"

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: ReactNode }) {
  const [skills, setSkills] = useState<Skill[]>(defaultSkills)
  const [songs, setSongs] = useState<Song[]>(defaultSongs)
  const [services, setServices] = useState<Service[]>(defaultServices)
  const [profileImage, setProfileImageState] = useState<string>(defaultProfileImage)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const savedSkills = localStorage.getItem("portfolio_skills")
    const savedSongs = localStorage.getItem("portfolio_songs")
    const savedServices = localStorage.getItem("portfolio_services")
    const savedProfileImage = localStorage.getItem("portfolio_profile_image")

    if (savedSkills) {
      setSkills(JSON.parse(savedSkills))
    }
    if (savedSongs) {
      setSongs(JSON.parse(savedSongs))
    }
    if (savedServices) {
      setServices(JSON.parse(savedServices))
    }
    if (savedProfileImage) {
      setProfileImageState(savedProfileImage)
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("portfolio_skills", JSON.stringify(skills))
    }
  }, [skills, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("portfolio_songs", JSON.stringify(songs))
    }
  }, [songs, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("portfolio_services", JSON.stringify(services))
    }
  }, [services, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("portfolio_profile_image", profileImage)
    }
  }, [profileImage, isLoaded])

  const updateSkill = (name: string, data: Partial<Skill>) => {
    setSkills((prev) => prev.map((skill) => (skill.name === name ? { ...skill, ...data } : skill)))
  }

  const addSkill = (skill: Skill) => {
    setSkills((prev) => [...prev, skill])
  }

  const removeSkill = (name: string) => {
    setSkills((prev) => prev.filter((skill) => skill.name !== name))
  }

  const addSong = (song: Song) => {
    setSongs((prev) => [...prev, song])
  }

  const updateSong = (id: string, data: Partial<Song>) => {
    setSongs((prev) => prev.map((song) => (song.id === id ? { ...song, ...data } : song)))
  }

  const removeSong = (id: string) => {
    setSongs((prev) => prev.filter((song) => song.id !== id))
  }

  const addService = (service: Service) => {
    setServices((prev) => [...prev, service])
  }

  const updateService = (id: string, data: Partial<Service>) => {
    setServices((prev) => prev.map((service) => (service.id === id ? { ...service, ...data } : service)))
  }

  const removeService = (id: string) => {
    setServices((prev) => prev.filter((service) => service.id !== id))
  }

  const setProfileImage = (url: string) => {
    setProfileImageState(url)
  }

  return (
    <DataContext.Provider
      value={{
        skills,
        songs,
        services,
        profileImage,
        updateSkill,
        addSkill,
        removeSkill,
        addSong,
        updateSong,
        removeSong,
        addService,
        updateService,
        removeService,
        setProfileImage,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
