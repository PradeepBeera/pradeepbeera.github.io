import { useEffect, useRef } from 'react'

interface Dot {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  alpha: number
  twinkleOffset: number
  color: string
  burst?: boolean
  life?: number
  maxLife?: number
}

const DOT_PALETTE = [
  '255, 255, 255',
  '245, 246, 248',
  '200, 212, 255',
  '167, 139, 250',
]

/**
 * Lightweight ambient falling-dots starfield with subtle cursor interactivity
 * and delicate burst particles when the user types anywhere on the page.
 * Automatically disabled when prefers-reduced-motion is enabled.
 */
export function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const pointer = { x: -9999, y: -9999 }

    const ambientCount = Math.min(Math.max(Math.floor((width * height) / 22000), 38), 88)
    const createAmbientDot = (startRandomY: boolean): Dot => {
      const color =
        Math.random() < 0.72
          ? DOT_PALETTE[0]
          : Math.random() < 0.65
            ? DOT_PALETTE[2]
            : DOT_PALETTE[3]
      return {
        x: Math.random() * width,
        y: startRandomY ? Math.random() * height : -8 - Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.22,
        vy: 0.28 + Math.random() * 0.72,
        r: 0.8 + Math.random() * 1.9,
        alpha: 0.16 + Math.random() * 0.42,
        twinkleOffset: Math.random() * Math.PI * 2,
        color,
      }
    }

    const dots: Dot[] = Array.from({ length: ambientCount }, () => createAmbientDot(true))
    const burstDots: Dot[] = []

    const spawnBurst = (count: number, originX?: number, originY?: number) => {
      for (let i = 0; i < count; i++) {
        if (burstDots.length > 90) burstDots.shift()
        const x =
          originX !== undefined
            ? originX + (Math.random() - 0.5) * 140
            : Math.random() * width
        const y =
          originY !== undefined
            ? originY + (Math.random() - 0.5) * 24
            : Math.random() * (height * 0.18)
        burstDots.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.9,
          vy: 1.1 + Math.random() * 1.8,
          r: 1.2 + Math.random() * 2.2,
          alpha: 0.55 + Math.random() * 0.4,
          twinkleOffset: Math.random() * Math.PI * 2,
          color: Math.random() < 0.75 ? DOT_PALETTE[0] : DOT_PALETTE[2],
          burst: true,
          life: 0,
          maxLife: 75 + Math.random() * 65,
        })
      }
    }

    const onResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * nextDpr
      canvas.height = height * nextDpr
      ctx.setTransform(nextDpr, 0, 0, nextDpr, 0, 0)
    }

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }

    const onMouseLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const active = document.activeElement as HTMLElement | null
      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) {
        const rect = active.getBoundingClientRect()
        spawnBurst(3, rect.left + Math.random() * rect.width, rect.top + 8)
      } else {
        spawnBurst(2)
      }
    }

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('keydown', onKeyDown, { passive: true })

    let rafId = 0
    let tick = 0

    const draw = () => {
      tick += 0.016
      ctx.clearRect(0, 0, width, height)

      // Ambient drifting/falling white dots
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        d.x += d.vx + Math.sin(tick + d.twinkleOffset) * 0.08
        d.y += d.vy

        // Gentle cursor deflection
        const dx = d.x - pointer.x
        const dy = d.y - pointer.y
        const distSq = dx * dx + dy * dy
        if (distSq < 13000 && distSq > 1) {
          const dist = Math.sqrt(distSq)
          const force = (114 - dist) / 114
          d.x += (dx / dist) * force * 0.75
          d.y += (dy / dist) * force * 0.45
        }

        if (d.y > height + 12 || d.x < -20 || d.x > width + 20) {
          dots[i] = createAmbientDot(false)
        }

        const twinkle = 0.75 + 0.25 * Math.sin(tick * 1.8 + d.twinkleOffset)
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${d.color}, ${(d.alpha * twinkle).toFixed(3)})`
        ctx.fill()
      }

      // Delicate falling burst dots spawned on keypress / typing
      for (let i = burstDots.length - 1; i >= 0; i--) {
        const b = burstDots[i]
        b.life = (b.life ?? 0) + 1
        b.x += b.vx + Math.sin(tick * 3 + b.twinkleOffset) * 0.2
        b.y += b.vy
        b.vy += 0.012 // subtle gravity

        const progress = b.life / (b.maxLife ?? 100)
        if (progress >= 1 || b.y > height + 20) {
          burstDots.splice(i, 1)
          continue
        }

        const fade = b.alpha * (1 - progress)
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r * (1 - progress * 0.35), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${b.color}, ${fade.toFixed(3)})`
        ctx.fill()

        // Tiny soft halo
        if (b.r > 1.8) {
          ctx.beginPath()
          ctx.arc(b.x, b.y, b.r * 2.4, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${b.color}, ${(fade * 0.14).toFixed(3)})`
          ctx.fill()
        }
      }

      rafId = window.requestAnimationFrame(draw)
    }

    rafId = window.requestAnimationFrame(draw)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] opacity-90"
    />
  )
}
