"use client"

import { useEffect, useRef } from "react"

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  hx: number
  hy: number
  size: number
  tone: number
}

const RADIUS = 110
const TONES = 4
const SPRING = 0.06
const FRICTION = 0.82

/**
 * Redraws an alpha-masked portrait as a field of soft dots that scatter from the cursor and settle back.
 *
 * Canvas 2D, no WebGL: points are sampled per theme. Dots carry "ink": on dark ground bright pixels get the
 * larger, denser, more opaque dots (light on black); on light ground dark pixels do, like a halftone print, so
 * the face never reads as a negative. Dots come from a few pre-rendered sprites, so a frame is just `drawImage` calls. Phones get a finer grid so the smaller face stays legible,
 * reduced motion gets one static frame, and the loop stops while off screen.
 */
export function ParticlePortrait({ src, className = "" }: { src: string; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const pointer = { x: -1e4, y: -1e4 }
    let particles: Particle[] = []
    let sprites: HTMLCanvasElement[] = []
    let frame = 0
    let visible = true
    let width = 0
    let height = 0
    let disposed = false
    let rect = canvas.getBoundingClientRect()
    let pointerNear = false
    let visibleBottom = Infinity

    const image = new Image()
    image.decoding = "async"
    image.src = src

    /** One soft dot per opacity step, tinted with the canvas's current text colour. */
    const makeSprites = () => {
      const color = getComputedStyle(canvas).color
      sprites = Array.from({ length: TONES }, (_, tone) => {
        const sprite = document.createElement("canvas")
        sprite.width = sprite.height = 16
        const spriteContext = sprite.getContext("2d")!
        const gradient = spriteContext.createRadialGradient(8, 8, 0, 8, 8, 8)
        gradient.addColorStop(0, color)
        gradient.addColorStop(0.55, color)
        gradient.addColorStop(1, "transparent")
        spriteContext.globalAlpha = 0.35 + (tone / (TONES - 1)) * 0.65
        spriteContext.fillStyle = gradient
        spriteContext.fillRect(0, 0, 16, 16)
        return sprite
      })
    }

    const sample = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      if (!width || !height || !image.naturalWidth) return
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight)
      const drawW = Math.round(image.naturalWidth * scale)
      const drawH = Math.round(image.naturalHeight * scale)
      const offsetX = (width - drawW) / 2
      const offsetY = height - drawH
      const gap = width < 480 ? 2 : 3

      const scratch = document.createElement("canvas")
      scratch.width = drawW
      scratch.height = drawH
      const scratchContext = scratch.getContext("2d", { willReadFrequently: true })
      if (!scratchContext) return
      scratchContext.drawImage(image, 0, 0, drawW, drawH)
      const { data } = scratchContext.getImageData(0, 0, drawW, drawH)

      const previous = particles
      const darkGround = document.documentElement.classList.contains("dark")
      particles = []
      for (let y = 0; y < drawH; y += gap) {
        for (let x = 0; x < drawW; x += gap) {
          const i = (y * drawW + x) * 4
          if (data[i + 3] < 128) continue
          const luminance = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255
          const ink = darkGround ? luminance : 1 - luminance
          if (Math.random() > 0.25 + ink * 0.9) continue
          const hx = offsetX + x + (Math.random() - 0.5) * gap * 0.6
          const hy = offsetY + y + (Math.random() - 0.5) * gap * 0.6
          const start = previous.length || reduceMotion ? { x: hx, y: hy } : { x: Math.random() * width, y: height + Math.random() * height * 0.5 }
          particles.push({
            x: start.x,
            y: start.y,
            vx: 0,
            vy: 0,
            hx,
            hy,
            size: 1.2 + ink * ink * gap * 1.1,
            tone: Math.min(TONES - 1, Math.floor(ink * TONES)),
          })
        }
      }

    }

    /** Canvas rect and the lowest y still on screen, cached so pointer moves never force layout. */
    const measure = () => {
      rect = canvas.getBoundingClientRect()
      visibleBottom = innerHeight - rect.top + RADIUS
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      for (const p of particles) {
        if (p.y < visibleBottom) context.drawImage(sprites[p.tone], p.x, p.y, p.size, p.size)
      }
    }

    const step = () => {
      frame = 0
      let moving = false
      for (const p of particles) {
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const distanceSq = dx * dx + dy * dy
        if (distanceSq < RADIUS * RADIUS) {
          const distance = Math.sqrt(distanceSq) || 1
          const force = (1 - distance / RADIUS) * 6
          p.vx += (dx / distance) * force
          p.vy += (dy / distance) * force
        }
        p.vx = (p.vx + (p.hx - p.x) * SPRING) * FRICTION
        p.vy = (p.vy + (p.hy - p.y) * SPRING) * FRICTION
        p.x += p.vx
        p.y += p.vy
        if (!moving && (Math.abs(p.vx) > 0.02 || Math.abs(p.vy) > 0.02)) moving = true
      }
      draw()
      if (moving && visible) frame = requestAnimationFrame(step)
    }

    const wake = () => {
      if (reduceMotion) draw()
      else if (visible && !frame) frame = requestAnimationFrame(step)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      const near = pointer.x > -RADIUS && pointer.y > -RADIUS && pointer.x < width + RADIUS && pointer.y < height + RADIUS
      if (!near && !pointerNear) return
      pointerNear = near
      wake()
    }

    const onPointerLeave = () => {
      pointer.x = pointer.y = -1e4
      wake()
    }

    const resize = new ResizeObserver(() => {
      measure()
      sample()
      wake()
    })

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) wake()
    })

    const themeChange = new MutationObserver(() => {
      makeSprites()
      sample()
      draw()
    })

    image.onload = () => {
      if (disposed) return
      makeSprites()
      resize.observe(canvas)
      visibility.observe(canvas)
      themeChange.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
      window.addEventListener("pointermove", onPointerMove, { passive: true })
      window.addEventListener("scroll", measure, { passive: true })
      document.documentElement.addEventListener("pointerleave", onPointerLeave)
    }

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
      themeChange.disconnect()
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("scroll", measure)
      document.documentElement.removeEventListener("pointerleave", onPointerLeave)
    }
  }, [src])

  return (
    <>
      <canvas ref={canvasRef} aria-hidden className={`block h-full w-full ${className}`} />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" className="absolute inset-0 h-full w-full object-contain object-bottom grayscale" />
      </noscript>
    </>
  )
}
