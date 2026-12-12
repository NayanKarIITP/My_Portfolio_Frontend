// Shared helpers for the site's pixel-art canvases: one black-to-electric-blue palette, 4x4 Bayer dithering and
// deterministic value noise (so the art looks the same on every visit).

export const PALETTE = [
  [5, 7, 13],
  [8, 13, 26],
  [11, 20, 42],
  [14, 30, 62],
  [17, 42, 88],
  [20, 58, 120],
  [24, 82, 165],
  [36, 115, 215],
  [70, 155, 250],
  [150, 205, 255],
] as const

export const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
].map((r) => r.map((v) => (v + 0.5) / 16))

export function makeNoise(seed: number) {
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
  const rnd = (x: number, y: number) => perm[(perm[x & 255] + (y & 255)) & 511] / 255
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

export function fbm(noise: (x: number, y: number) => number, x: number, y: number, octaves: number) {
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
