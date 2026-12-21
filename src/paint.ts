import { H, W, type State } from './game.ts'
import type { Name } from './sprites.ts'

export const HORIZON = 124
export const clamp = (v: number) => Math.max(0, Math.min(1, v))
/** Immer gleiche Zufallszahl von 0 bis 1 zu einer Zahl. */
export const hash = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453
  return v - Math.floor(v)
}

export type RGB = [number, number, number]
export const mixRGB = (a: RGB, b: RGB, t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t)) as RGB
export const mix = (a: RGB, b: RGB, t: number) => `rgb(${mixRGB(a, b, t).join()})`
export const NIGHT: RGB[] = [[24, 20, 54], [38, 30, 78], [62, 44, 100], [98, 62, 116]]
export const DAWN: RGB[] = [[74, 92, 160], [170, 116, 160], [240, 142, 122], [252, 200, 122]]

/** Ein Kapitelbild: `back` liegt hinter Fundstücken und Hindernissen, `front` davor. */
export type Scene = { back(s: State): void; front(s: State): void }
export type Painter = ReturnType<typeof createPainter>

export function createPainter(g: CanvasRenderingContext2D, sprites: Record<Name, HTMLCanvasElement>, calm: boolean) {
  const box = (color: string, x: number, y: number, w: number, h: number) => {
    g.fillStyle = color
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }

  /** Streifen von oben bis zum Horizont. */
  function bands(colors: string[]) {
    const heights = [0, 34, 66, 94, HORIZON]
    colors.forEach((color, i) => box(color, 0, heights[i], W, heights[i + 1] - heights[i]))
  }

  function stars(frame: number) {
    for (let i = 0; i < 46; i++) {
      const blink = !calm && hash(i + Math.floor(frame / 40)) > 0.93
      if (!blink) box(i % 5 ? '#b9a9d8' : '#fff3d0', hash(i) * W, 6 + hash(i + 99) * 80, 2, 2)
    }
  }

  function moon(y: number) {
    box('#fff3d0', 446, y, 16, 24)
    box('#fff3d0', 442, y + 4, 24, 16)
    box('#e3cfa4', 448, y + 6, 4, 4)
    box('#e3cfa4', 456, y + 14, 4, 2)
  }

  function ground(dist: number, fill: string, line: string, x0: number, x1: number) {
    if (x1 <= x0) return
    box(fill, x0, HORIZON, x1 - x0, H - HORIZON)
    box(line, x0, HORIZON, x1 - x0, 2)
    const first = Math.floor(dist / 26)
    for (let i = first; i < first + 26; i++) {
      const x = i * 26 - dist + hash(i) * 20
      if (x > x0 && x < x1 - 8) box(line, x, HORIZON + 6 + Math.floor(hash(i + 7) * 9) * 2, 2 + Math.floor(hash(i + 3) * 4) * 2, 2)
    }
  }

  return {
    g, calm, box, bands, stars, moon, ground,
    sprite: (name: Name, x: number, y: number) => g.drawImage(sprites[name], Math.round(x), Math.round(y)),
  }
}
