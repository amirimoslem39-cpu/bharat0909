"use client"

import { useState } from "react"
import { Gamepad2, Copy, Check } from "lucide-react"

export function BgmiSection() {
  const [copied, setCopied] = useState(false)
  const bgmiId = "55668010499"

  const handleCopy = () => {
    navigator.clipboard.writeText(bgmiId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="bgmi" className="py-20 px-4">
      <div className="max-w-xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          <span className="text-gradient">Gaming</span>
        </h2>

        <div className="glass rounded-2xl p-6 flex items-center justify-between group hover:border-neon-cyan/30 transition-all">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-neon-cyan/10">
              <Gamepad2 className="w-8 h-8 text-neon-cyan" />
            </div>
            <div>
              <h3 className="text-sm text-muted-foreground uppercase tracking-wider">BGMI ID</h3>
              <p className="text-xl font-mono text-foreground">{bgmiId}</p>
            </div>
          </div>
          <button onClick={handleCopy} className="p-2 rounded-lg glass hover:bg-neon-cyan/20 transition-colors">
            {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 text-muted-foreground" />}
          </button>
        </div>
      </div>
    </section>
  )
}
