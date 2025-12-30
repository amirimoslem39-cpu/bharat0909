"use client"

import type React from "react"

import { useState } from "react"
import { X, Lock } from "lucide-react"

interface ControlModeProps {
  onClose: () => void
  onSuccess: () => void
}

export function ControlMode({ onClose, onSuccess }: ControlModeProps) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === "decoder1") {
      onSuccess()
    } else {
      setError(true)
      setTimeout(() => setError(false), 1000)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
      <div
        className={`glass rounded-2xl p-8 w-full max-w-sm transition-all ${error ? "animate-shake border-red-500" : ""}`}
      >
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-neon-cyan" />
            <h3 className="text-lg font-semibold text-foreground">Control Mode</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-full">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className={`w-full px-4 py-3 bg-muted rounded-lg text-foreground focus:outline-none focus:ring-2 transition-all ${
              error ? "ring-2 ring-red-500" : "focus:ring-neon-cyan"
            }`}
            autoFocus
          />
          <button
            type="submit"
            className="w-full mt-4 px-4 py-3 bg-neon-cyan text-black font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            Activate
          </button>
        </form>

        <style jsx>{`
          @keyframes shake {
            0%,
            100% {
              transform: translateX(0);
            }
            25% {
              transform: translateX(-5px);
            }
            75% {
              transform: translateX(5px);
            }
          }
          .animate-shake {
            animation: shake 0.3s ease-in-out;
          }
        `}</style>
      </div>
    </div>
  )
}
