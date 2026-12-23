import { GROUND, H, W, type Platform, type State } from './game.ts'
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
export const BLUE: RGB[] = [[82, 158, 214], [122, 188, 228], [168, 212, 234], [212, 232, 232]]
export const DAWN: RGB[] = [[74, 92, 160], [170, 116, 160], [240, 142, 122], [252, 200, 122]]

/** Ein Kapitelbild: `back` liegt hinter Fundstücken und Hindernissen, `front` davor. */
export type Scene = { back(s: State): void; front(s: State): void; /** Farbe in den Spalten im Boden */ pit?: string; platform?(s: State, p: Platform): void }
export type Painter = ReturnType<typeof createPainter>

export function createPainter(g: CanvasRenderingContext2D, sprites: Record<Name, HTMLCanvasElement>, calm: boolean) {
  const box = (color: string, x: number, y: number, w: number, h: number) => {
    g.fillStyle = color
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }

  /** Sichtbare Höhe. Das Spielfeld reicht von 0 bis H, der Rest ist mehr Himmel und mehr Boden. */
  const view = { top: 0, bottom: H }

  /** Streifen von oben bis zum Horizont. */
  function bands(colors: string[]) {
    const heights = [0, 34, 66, 94, HORIZON].map(y => Math.round(HORIZON - ((HORIZON - y) * (HORIZON - view.top)) / HORIZON))
    colors.forEach((color, i) => box(color, 0, heights[i], W, heights[i + 1] - heights[i]))
  }

  function stars(frame: number) {
    for (let i = 0; i < 46; i++) {
      const blink = !calm && hash(i + Math.floor(frame / 40)) > 0.93
      if (!blink) box(i % 5 ? '#b9a9d8' : '#fff3d0', hash(i) * W, view.top + 6 + hash(i + 99) * (80 - view.top), 2, 2)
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
    box(fill, x0, HORIZON, x1 - x0, view.bottom - HORIZON)
    // Tiefer im Boden wird die Erde dunkler.
    g.globalAlpha = 0.16
    for (const y of [H + 6, H + 34, H + 80]) box('#181436', x0, y, x1 - x0, Math.max(0, view.bottom - y))
    g.globalAlpha = 1
    box(line, x0, HORIZON, x1 - x0, 2)
    // Steine in der Erde, wo der Bildschirm mehr Boden zeigt
    for (let y = H + 20, row = 0; y < view.bottom; y += 22, row++) {
      for (let i = Math.floor(dist / 90); i < (dist + W) / 90; i++) {
        const x = i * 90 - dist + hash(i * 7 + row) * 60
        if (x < x0 || x > x1 - 24) continue
        g.globalAlpha = 0.2
        box('#181436', x, y, 12 + Math.floor(hash(i + row * 5) * 6) * 2, 6)
        g.globalAlpha = 0.12
        box('#ffffff', x + 2, y, 8, 2)
      }
    }
    g.globalAlpha = 1
    const first = Math.floor(dist / 26)
    for (let i = first; i < first + 26; i++) {
      const x = i * 26 - dist + hash(i) * 20
      if (x > x0 && x < x1 - 8) box(line, x, HORIZON + 6 + Math.floor(hash(i + 7) * 9) * 2, 2 + Math.floor(hash(i + 3) * 4) * 2, 2)
    }
  }

  function clouds(dist: number, alpha: number) {
    g.globalAlpha = alpha
    for (let i = 0; i < 5; i++) {
      const x = ((hash(i + 2) * 900 + i * 180 - dist * 0.12) % 800 + 800) % 800 - 100
      const y = 14 + hash(i + 20) * 40
      box('#ffffff', x, y + 8, 64, 10)
      box('#ffffff', x + 12, y, 34, 10)
      box('#dbe9f0', x + 4, y + 16, 56, 4)
    }
    g.globalAlpha = 1
  }

  /** Zwei Hügelketten. `up` von 0 bis 1 lässt sie aus dem Boden wachsen. */
  function hills(dist: number, up: number, colors: [far: string, near: string]) {
    if (!up) return
    for (const [layer, speed, height] of [[0, 0.15, 44], [1, 0.3, 26]]) {
      const first = Math.floor((dist * speed) / 12)
      for (let i = first; i <= first + W / 12 + 1; i++) {
        const top = (height + height * 0.4 * Math.sin(i * 0.23 + height) + height * 0.25 * Math.sin(i * 0.61)) * up
        box(colors[layer], i * 12 - dist * speed, HORIZON - Math.round(top / 2) * 2, 12, 60)
      }
    }
  }

  /** `leaves` von 0 bis 1: So viel Laub trägt der Baum noch. */
  function tree(x: number, grow: number, i: number, leaves = 1) {
    const h = (34 + hash(i + 4) * 18) * grow
    const top = HORIZON + 2 - h
    const w = 36 * grow
    box('#7d5236', x + 14, top, 8, h)
    if (leaves < 1) {
      for (const [dx, dy, bw, bh] of [[4, -10, 4, 14], [4, 2, 12, 4], [22, -4, 10, 4], [30, -14, 4, 12], [16, -16, 4, 18]]) box('#7d5236', x + dx, top + dy, bw, bh)
    }
    if (leaves <= 0) return
    const green = (a: RGB) => mix([168, 118, 62], a, leaves)
    const lw = w * (0.5 + leaves / 2)
    box(green([79, 145, 72]), x + 18 - lw / 2, top - 14 * grow, lw, 24 * grow * leaves)
    box(green([95, 166, 83]), x + 18 - lw / 3, top - 22 * grow, lw / 1.5, 24 * grow * leaves)
    if (grow === 1 && leaves === 1) for (const [dx, dy] of [[6, -8], [18, -14], [26, -2], [14, 2]]) box(i & 1 ? '#f0603f' : '#ffb347', x + dx, top + dy, 4, 4)
  }

  /** Die Arche, 206 breit und 78 hoch. */
  function ark(x: number, y: number) {
    box('#6d4430', x + 8, y + 36, 190, 34)
    box('#6d4430', x + 20, y + 70, 166, 8)
    box('#8d5a34', x, y + 30, 206, 10)
    box('#8d5a34', x + 44, y + 4, 118, 28)
    box('#b0713f', x + 36, y, 134, 6)
    for (let i = 0; i < 4; i++) box('#2d1c33', x + 54 + i * 28, y + 12, 12, 12)
    for (let i = 0; i < 5; i++) box('#57351f', x + 16 + i * 36, y + 50, 24, 2)
  }

  /** Mittelpunkt unten, Radius außen. */
  function rainbow(cx: number, cy: number, radius: number) {
    const colors = ['#d9534a', '#ef9a45', '#f5d765', '#69b36a', '#4a8fd0', '#7a66b8']
    for (let x = -radius; x < radius; x += 4) colors.forEach((color, i) => {
      const rise = (r: number) => Math.sqrt(Math.max(0, r * r - x * x))
      const top = rise(radius - i * 6)
      if (top) box(color, cx + x, cy - top, 4, Math.max(7, top - rise(radius - 6 - i * 6)))
    })
  }

  const sprite = (name: Name, x: number, y: number, scale = 1) => g.drawImage(sprites[name], Math.round(x), Math.round(y), sprites[name].width * scale, sprites[name].height * scale)

  /** Zwei Priester tragen die Bundeslade an Stangen. */
  function carryArk(x: number, back: number, front: number, leg: 'A' | 'B') {
    sprite(`priest${leg}`, x - 44, back)
    sprite(`priest${leg === 'A' ? 'B' : 'A'}`, x + 24, front)
    box('#b0713f', x - 22, (back + front) / 2 + 26, 60, 4)
    sprite('covenantArk', x - 4, (back + front) / 2 + 10)
  }

  /** Jerusalem mit Häusern und Mauer ab `start`. `dusk` färbt es abendlich. */
  function city(scroll: number, start: number, dusk: number, end = Infinity) {
    for (const row of [1, 0]) for (let i = Math.floor((scroll - 100) / 76); i * 76 < scroll + W; i++) {
      const at = i * 76 + row * 38
      if (at < start || at > end) continue
      const x = at - scroll
      const h = 26 + row * 34 + Math.floor(hash(i + row * 30) * 4) * 6
      const top = HORIZON - 18 - h
      const wall = (color: RGB) => mix(color, [226, 150, 110], dusk)
      box(wall(row ? [206, 180, 146] : [226, 198, 158]), x, top, 70, h + 20)
      box(wall([184, 154, 122]), x + 56, top, 14, h + 20)
      box(wall([244, 222, 182]), x - 2, top - 4, 74, 6)
      box(wall([104, 74, 72]), x + 14, top + 12, 10, 12)
      if (row) continue
      // Stadtmauer davor
      box(wall([214, 178, 128]), x, HORIZON - 26, 76, 28)
      for (let dx = 0; dx < 76; dx += 19) box(wall([232, 200, 150]), x + dx, HORIZON - 34, 11, 10)
      for (let dx = 8; dx < 76; dx += 24) box(wall([186, 148, 104]), x + dx, HORIZON - 14 + (dx % 5) * 2, 14, 2)
    }
  }

  /** `strength` von 0 bis 1 */
  function rainfall(frame: number, strength: number) {
    g.globalAlpha = 0.5
    const t = calm ? 0 : frame
    for (let i = 0; i < 70 * strength; i++) {
      const y = view.top + ((hash(i) * 900 + t * 9) % (GROUND - view.top))
      box('#b4d2e4', (((hash(i + 80) * W - t * 3) % W) + W) % W, y, 2, 10)
    }
    g.globalAlpha = 1
  }

  return {
    rainfall, city, carryArk, sprite, sprites, ark, rainbow, g, calm, view, box, bands, stars, moon, ground, clouds, hills, tree,
  }
}
