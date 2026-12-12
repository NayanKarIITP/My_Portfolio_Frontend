"use client"

import { useEffect, useRef } from "react"
import { BAYER, PALETTE, fbm, makeNoise } from "@/lib/pixel-art"

/*
 * Faint, slowly drifting dithered pixel clouds behind a section. Strongest in the side margins of
 * wide screens and very faint behind the content, so text stays readable. Transparent elsewhere.
 *
 * Built lazily when the section first scrolls into view, animated at ~8 fps only while visible,
 * rebuilt when the section's size changes, and static for visitors who prefer reduced motion.
 */

const SCALE = 6 // CSS px per art pixel: bigger blocks than the hero sky
// Matches the page container: max-w-[90rem], or 100rem from 1800px wide.
const contentMax = (w: number) => (w >= 1800 ? 1600 : 1440)
const LEVELS = [PALETTE[2], PALETTE[3], PALETTE[4]]

export function PixelGutters({ seed = 1, className = "" }: { seed?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const noise = makeNoise(seed * 31 + 5)

    let W = 0
    let H = 0
    let TW = 0
    let tex = new Float32Array(0)
    let mask = new Float32Array(0)
    let img: ImageData | null = null
    let built = false
    let visible = false
    let raf = 0
    let last = 0

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width < 10 || rect.height < 10) return
      W = Math.ceil(rect.width / SCALE)
      H = Math.ceil(rect.height / SCALE)
      canvas.width = W
      canvas.height = H
      img = ctx.createImageData(W, H)

      TW = W * 2
      tex = new Float32Array(TW * H)
      const wrap = TW / 18
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < TW; x++) {
          const t = x / TW
          const nx = x / 18
          const ny = y / 11 + seed * 7
          tex[y * TW + x] = fbm(noise, nx, ny, 3) * (1 - t) + fbm(noise, nx - wrap, ny, 3) * t
        }
      }

      // Horizontal mask: 1 in the side margins, faint behind the content column.
      const half = W / 2
      const inner = Math.min(half - 4, contentMax(window.innerWidth) / SCALE / 2 - 10)
      mask = new Float32Array(W)
      for (let x = 0; x < W; x++) {
        const d = Math.abs(x + 0.5 - half) - inner // >0 means in the margin
        mask[x] = d > 0 ? Math.min(1, 0.45 + d / 18) : Math.max(0.12, 0.45 + d / 40)
      }
      built = true
    }

    const render = (time: number) => {
      if (!img) return
      const d = img.data
      const off = Math.floor((time / 1000) * 1.2) % TW
      for (let y = 0; y < H; y++) {
        // Fade out toward the top and bottom edges of the section.
        const edge = Math.min(1, Math.min(y, H - 1 - y) / 8)
        const row = y * TW
        for (let x = 0; x < W; x++) {
          const i = (y * W + x) * 4
          const c = tex[row + ((x + off) % TW)]
          const v = Math.max(0, (c - 0.5) / 0.3) * mask[x] * edge
          const k = Math.floor(v * 3 + BAYER[y & 3][x & 3]) - 1
          if (k < 0) {
            d[i + 3] = 0
            continue
          }
          const col = LEVELS[k > 2 ? 2 : k]
          d[i] = col[0]
          d[i + 1] = col[1]
          d[i + 2] = col[2]
          d[i + 3] = 255
        }
      }
      ctx.putImageData(img, 0, 0)
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden || now - last < 125) return
      last = now
      render(now)
    }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        if (visible && !built) {
          build()
          render(performance.now())
          if (!reduceMotion) raf = requestAnimationFrame(loop)
        }
      },
      { rootMargin: "200px 0px" },
    )
    io.observe(canvas)

    // Rebuild when the section changes size (window resize, expanding a details block).
    let timer: ReturnType<typeof setTimeout>
    let lastSize = ""
    const ro = new ResizeObserver(([entry]) => {
      const size = `${Math.round(entry.contentRect.width / 40)}x${Math.round(entry.contentRect.height / 40)}`
      if (size === lastSize) return
      lastSize = size
      if (!built) return
      clearTimeout(timer)
      timer = setTimeout(() => {
        build()
        render(performance.now())
      }, 250)
    })
    ro.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      clearTimeout(timer)
    }
  }, [seed])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full ${className}`}
      style={{ imageRendering: "pixelated" }}
    />
  )
}

/** Static pixel ridge silhouette, used above the footer. */
export function PixelRidge({ seed = 3, className = "" }: { seed?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const noise = makeNoise(seed)

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const W = Math.ceil(rect.width / 5)
      const H = Math.ceil(rect.height / 5)
      if (W < 2 || H < 2) return
      canvas.width = W
      canvas.height = H
      const img = ctx.createImageData(W, H)
      const d = img.data
      const far = Array.from({ length: W }, (_, x) => H * (0.35 + 0.35 * fbm(noise, x / 30, 1.7, 4)))
      const near = Array.from({ length: W }, (_, x) => H * (0.6 + 0.3 * fbm(noise, x / 18 + 40, 5.1, 4)))
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const i = (y * W + x) * 4
          let col: readonly number[] | null = null
          if (y >= near[x]) col = PALETTE[1]
          else if (y >= far[x]) col = (y - far[x] < 2 ? PALETTE[5] : PALETTE[3])
          else {
            // Dithered glow above the far ridge
            const g = 1 - (far[x] - y) / (H * 0.35)
            if (g > 0 && g * 0.6 > BAYER[y & 3][x & 3]) col = PALETTE[2]
          }
          if (col) {
            d[i] = col[0]
            d[i + 1] = col[1]
            d[i + 2] = col[2]
            d[i + 3] = 255
          }
        }
      }
      ctx.putImageData(img, 0, 0)
    }

    draw()
    let timer: ReturnType<typeof setTimeout>
    const onResize = () => {
      clearTimeout(timer)
      timer = setTimeout(draw, 200)
    }
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("resize", onResize)
      clearTimeout(timer)
    }
  }, [seed])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none block h-full w-full ${className}`}
      style={{ imageRendering: "pixelated" }}
    />
  )
}
