"use client"

import { useEffect, useRef, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  life: number
  hue: number
}

export default function BirthdayPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [particles, setParticles] = useState<Particle[]>([])
  const particleIdRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    let animationId: number

    const createParticles = (x?: number, y?: number) => {
      const centerX = x ?? canvas.width / 2
      const centerY = y ?? canvas.height / 2
      const newParticles: Particle[] = Array.from({ length: 40 }).map(() => ({
        id: particleIdRef.current++,
        x: centerX,
        y: centerY,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8 - 2,
        life: 1,
        hue: Math.random() * 60 + 240, // Purple to pink range
      }))
      setParticles((prev) => [...prev, ...newParticles])
    }

    const animate = () => {
      ctx.fillStyle = "rgba(255, 255, 255, 0.15)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      setParticles((prev) => {
        const updated = prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.1,
            life: p.life - 0.01,
          }))
          .filter((p) => p.life > 0)

        updated.forEach((p) => {
          ctx.globalAlpha = p.life * 0.8
          ctx.fillStyle = `hsl(${p.hue}, 100%, 60%)`
          ctx.beginPath()
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2)
          ctx.fill()
        })

        ctx.globalAlpha = 1
        return updated
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    const interval = setInterval(() => createParticles(), 1200)

    return () => {
      cancelAnimationFrame(animationId)
      clearInterval(interval)
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  const handleCelebrate = () => {
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect()
      const x = rect.width / 2
      const y = rect.height / 2

      for (let i = 0; i < 150; i++) {
        setTimeout(() => {
          setParticles((prev) => [
            ...prev,
            {
              id: particleIdRef.current++,
              x,
              y,
              vx: (Math.random() - 0.5) * 12,
              vy: (Math.random() - 0.5) * 12 - 3,
              life: 1,
              hue: Math.random() * 60 + 240,
            },
          ])
        }, i * 5)
      }
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center overflow-hidden p-4">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-16 md:p-24 shadow-2xl">
          <div className="mb-8">
            <h1 className="text-7xl md:text-9xl font-light tracking-tight mb-4 bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
              Alizeh
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
          </div>

          <div className="mb-12">
            <p className="text-6xl md:text-8xl font-bold text-white drop-shadow-lg">24</p>
          </div>

          <button
            onClick={handleCelebrate}
            className="px-8 py-4 rounded-full font-semibold text-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white border-2 border-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
          >
            Celebrate
          </button>
        </div>
      </div>
    </main>
  )
}
