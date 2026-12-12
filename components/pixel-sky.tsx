"use client"

import { useEffect, useRef } from "react"

/*
 * Generative pixel-art night sky: dithered gradient, drifting clouds, stars, two parallax ridges
 * and a small antenna with a blinking light. Rendered at low resolution and scaled up with
 * `image-rendering: pixelated`, using 4x4 Bayer ordered dithering over a fixed indigo palette.
 *
 * Cost control: cloud noise is precomputed once into a wide tiling texture and only scrolled per
 * frame; the loop runs at ~12 fps, pauses when off-screen or the tab is hidden, and renders a
 * single still frame when the visitor prefers reduced motion.
 */

const PALETTE = [
  [13, 11, 38],
  [20, 17, 62],
  [29, 25, 84],
  [39, 33, 110],
  [50, 42, 138],
  [64, 54, 166],
  [85, 72, 194],
  [112, 98, 216],
  [146, 134, 236],
  [190, 182, 252],
] as const
const STAR = [236, 233, 255]
const BEACON = [212, 247, 76]

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
].map((r) => r.map((v) => (v + 0.5) / 16))

// Deterministic value noise so the scene looks the same on every visit.
function makeNoise(seed: number) {
  const perm = new Uint8Array(512)
  const p = Array.from({ length: 256 }, (_, i) => i)
  let s = seed
  for (let i = 255; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0
    const j = s % (i + 1)
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255]
  const fade = (t: number) => t * t * (3 - 2 * t)
  const rnd = (x: number, y: number) => perm[(perm[x & 255] + y) & 511] / 255
  return (x: number, y: number) => {
    const xi = Math.floor(x)
    const yi = Math.floor(y)
    const xf = fade(x - xi)
    const yf = fade(y - yi)
    const a = rnd(xi, yi)
    const b = rnd(xi + 1, yi)
    const c = rnd(xi, yi + 1)
    const d = rnd(xi + 1, yi + 1)
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf
  }
}

function fbm(noise: (x: number, y: number) => number, x: number, y: number, octaves: number) {
  let v = 0
  let amp = 0.5
  let f = 1
  for (let i = 0; i < octaves; i++) {
    v += amp * noise(x * f, y * f)
    f *= 2
    amp *= 0.5
  }
  return v / (1 - Math.pow(0.5, octaves))
}

export function PixelSky({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const noise = makeNoise(7)
    const noise2 = makeNoise(42)

    let W = 0
    let H = 0
    let img: ImageData
    let cloudA: Float32Array
    let cloudB: Float32Array
    let TW = 0
    let ridgeFar: Float32Array
    let ridgeNear: Float32Array
    let RW = 0
    let stars: { x: number; y: number; phase: number }[] = []
    let antennaX = 0

    const setup = () => {
      const rect = canvas.getBoundingClientRect()
      const scale = rect.width < 640 ? 3 : 4 // CSS px per art pixel
      W = Math.max(80, Math.ceil(rect.width / scale))
      H = Math.max(60, Math.ceil(rect.height / scale))
      canvas.width = W
      canvas.height = H
      img = ctx.createImageData(W, H)

      // Wide, horizontally tiling cloud textures (two layers drifting at different speeds).
      TW = W * 3
      cloudA = new Float32Array(TW * H)
      cloudB = new Float32Array(TW * H)
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < TW; x++) {
          // Blend the right edge into the left so the texture loops without a seam.
          const t = x / TW
          const nx = x / 46
          const ny = y / 22
          const wrap = TW / 46
          const a = fbm(noise, nx, ny, 4) * (1 - t) + fbm(noise, nx - wrap, ny, 4) * t
          const b = fbm(noise2, nx * 1.6, ny * 1.4 + 9, 3) * (1 - t) + fbm(noise2, (nx - wrap) * 1.6, ny * 1.4 + 9, 3) * t
          cloudA[y * TW + x] = a
          cloudB[y * TW + x] = b
        }
      }

      // Ridges: wide tiling height maps, scrolled slowly for parallax.
      RW = W * 4
      ridgeFar = new Float32Array(RW)
      ridgeNear = new Float32Array(RW)
      for (let x = 0; x < RW; x++) {
        const t = x / RW
        const f = (o: number, s: number) => fbm(noise2, (x + o) / s, 3.3, 4) * (1 - t) + fbm(noise2, (x + o - RW) / s, 3.3, 4) * t
        ridgeFar[x] = H * (0.66 + 0.16 * (f(0, 34) - 0.5) * 2)
        ridgeNear[x] = H * (0.8 + 0.12 * (f(900, 22) - 0.5) * 2)
      }

      // Stars in the upper sky.
      let s = 99
      const rand = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
      stars = Array.from({ length: Math.round((W * H) / 700) }, () => ({
        x: Math.floor(rand() * W),
        y: Math.floor(rand() * H * 0.55),
        phase: rand() * Math.PI * 2,
      }))
      antennaX = Math.floor(W * 0.72)
    }

    const render = (time: number) => {
      const d = img.data
      const t = time / 1000
      const offA = Math.floor(t * 2.2) % TW
      const offB = Math.floor(t * 4.1) % TW
      const offFar = Math.floor(t * 0.6) % RW
      const offNear = Math.floor(t * 1.4) % RW
      const n = PALETTE.length - 1

      for (let y = 0; y < H; y++) {
        const yy = y / H
        // Brighter toward the horizon, like city glow under cloud.
        const base = 0.08 + 0.42 * Math.pow(yy, 1.6)
        // Clouds mostly in a band across the middle of the sky.
        const band = Math.exp(-Math.pow((yy - 0.45) / 0.27, 2))
        const rowA = y * TW
        for (let x = 0; x < W; x++) {
          const i = (y * W + x) * 4
          const bayer = BAYER[y & 3][x & 3]
          let v: number

          const near = ridgeNear[(x + offNear) % RW]
          const far = ridgeFar[(x + offFar) % RW]
          if (y >= near) {
            v = 0.02 + 0.06 * ((y - near) / (H - near + 1)) // dark foreground hill
          } else if (y >= far) {
            v = 0.14 + 0.2 * Math.pow(1 - (y - far) / (near - far + 1), 3) // mid ridge, lit on its crest
          } else {
            const ca = cloudA[rowA + ((x + offA) % TW)]
            const cb = cloudB[rowA + ((x + offB) % TW)]
            const c = ca * 0.65 + cb * 0.35
            const cloud = Math.max(0, Math.min(1, (c - 0.43) / 0.24)) * band
            v = base + cloud * 0.86
          }

          let k = Math.floor(v * n + bayer)
          if (k < 0) k = 0
          else if (k > n) k = n
          const col = PALETTE[k]
          d[i] = col[0]
          d[i + 1] = col[1]
          d[i + 2] = col[2]
          d[i + 3] = 255
        }
      }

      // Stars: twinkle, and hide behind clouds/ridges.
      for (const st of stars) {
        const i = (st.y * W + st.x) * 4
        if (d[i + 2] > PALETTE[3][2]) continue
        if (Math.sin(t * 1.7 + st.phase) > -0.2) {
          d[i] = STAR[0]
          d[i + 1] = STAR[1]
          d[i + 2] = STAR[2]
        }
      }

      // Antenna on the far ridge with a blinking light (a small nod to servers).
      const baseY = Math.floor(ridgeFar[(antennaX + offFar) % RW])
      for (let k = 1; k <= 7; k++) {
        const y = baseY - k
        if (y < 0) break
        const i = (y * W + antennaX) * 4
        d[i] = PALETTE[1][0]
        d[i + 1] = PALETTE[1][1]
        d[i + 2] = PALETTE[1][2]
      }
      if (Math.floor(t * 1.25) % 2 === 0 && baseY - 8 >= 0) {
        const i = ((baseY - 8) * W + antennaX) * 4
        d[i] = BEACON[0]
        d[i + 1] = BEACON[1]
        d[i + 2] = BEACON[2]
      }

      ctx.putImageData(img, 0, 0)
    }

    setup()
    render(0)
    if (reduceMotion) return

    let raf = 0
    let last = 0
    let running = true
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!running || now - last < 83) return // ~12 fps is plenty for pixel art
      last = now
      render(now)
    }
    raf = requestAnimationFrame(loop)

    const io = new IntersectionObserver(([e]) => (running = e.isIntersecting && !document.hidden))
    io.observe(canvas)
    const onVis = () => (running = !document.hidden)
    document.addEventListener("visibilitychange", onVis)

    let resizeTimer: ReturnType<typeof setTimeout>
    let lastWidth = canvas.getBoundingClientRect().width
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        const w = canvas.getBoundingClientRect().width
        if (Math.abs(w - lastWidth) < 40) return // ignore mobile address-bar height changes
        lastWidth = w
        setup()
        render(performance.now())
      }, 200)
    }
    window.addEventListener("resize", onResize)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
      window.removeEventListener("resize", onResize)
      clearTimeout(resizeTimer)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{ imageRendering: "pixelated", width: "100%", height: "100%", display: "block" }}
    />
  )
}
