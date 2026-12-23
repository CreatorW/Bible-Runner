import { CALF, PEAK, ROCK, TENT } from '../chapters/sinai.ts'
import { GROUND, PART_FRAMES, W, follower, type State } from '../game.ts'
import { BLUE, HORIZON, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const HAZE: RGB[] = [[112, 170, 206], [160, 198, 208], [208, 214, 196], [240, 222, 176]]
const STORM: RGB[] = [[40, 36, 62], [66, 54, 80], [102, 74, 90], [146, 96, 88]]

export function sinaiScene({ g, calm, view, box, bands, clouds, hills, ground, sprite }: Painter): Scene {
  /** Wie dicht Rauch und Dunkel um den Berg sind. */
  const storm = (s: State) => clamp((s.dist - ROCK - 400) / 2200) * (1 - clamp((s.dist - PEAK + 1800) / 2400))
  const land = (s: State, color: RGB) => mix(color, [70, 56, 70], storm(s) * 0.5)
  /** Wie viel Wasser schon aus dem Felsen fließt. */
  const water = (s: State) => s.mode === 'parting' ? clamp((s.modeFrame - 60) / (PART_FRAMES - 90)) : s.seaOpen ? 1 : 0

  function mountain(s: State) {
    const x = 640 - (s.dist - ROCK) * 0.036
    if (s.dist < ROCK - 1500 || x < -200 || x > W + 200) return
    const top = 30
    for (let y = top; y < HORIZON; y += 4) {
      const half = 22 + (y - top) * 1.5 + Math.floor(hash(y) * 5) * 4
      box(land(s, [160, 104, 84]), x - half, y, half * 2, 4)
      box(land(s, [128, 80, 74]), x + half * 0.2, y, half * 0.8, 4)
    }
    const smoke = storm(s)
    if (!smoke) return
    // Feuer auf dem Gipfel, darüber Rauch wie aus einem Ofen (2Mo 19,18)
    const t = calm ? 0 : Math.floor(s.frame / 8)
    g.globalAlpha = smoke
    for (let i = 0; i < 9; i++) {
      const h = 10 + Math.floor(hash(i + t) * 5) * 4
      box('#e2562f', x - 27 + i * 6, top + 4 - h, 6, h)
      box('#ffb347', x - 27 + i * 6, top + 4 - h / 2, 6, h / 2)
    }
    for (let i = 0; i < 34; i++) {
      const rise = (hash(i) * 150 + (calm ? 0 : s.frame * 0.25)) % 150
      const w = 36 + rise * 0.5
      g.globalAlpha = smoke * 0.55 * (1 - rise / 170)
      box(i & 1 ? '#4a4258' : '#6a5c6c', x - w / 2 + (hash(i + 60) - 0.5) * (50 + rise), top - 12 - rise, w, 14)
    }
    // Selten ein Blitz, ohne dass das ganze Bild flackert
    if (!calm && s.frame % 210 < 14) {
      let bx = x + 60 - hash(Math.floor(s.frame / 210)) * 120
      g.globalAlpha = smoke
      for (let y = view.top; y < 50; y += 10) {
        const next = bx + (hash(y + Math.floor(s.frame / 210)) - 0.5) * 24
        box('#fff3c4', Math.min(bx, next), y, Math.abs(next - bx) + 4, 4)
        box('#fff3c4', next, y, 4, 10)
        bx = next
      }
    }
    g.globalAlpha = 1
  }

  /** Zelte des Lagers aus dunklem Ziegenhaar */
  function camp(s: State) {
    for (let i = Math.floor((s.dist * 0.5 - 90) / 150); i * 150 < s.dist * 0.5 + W; i++) {
      if (hash(i + 3) < 0.35) continue
      const x = i * 150 + hash(i) * 50 - s.dist * 0.5
      for (let y = 0; y < 28; y += 4) box(land(s, i & 1 ? [122, 84, 72] : [146, 104, 80]), x + 34 - 10 - y, HORIZON - 26 + y, 20 + y * 2, 4)
      box(land(s, [58, 40, 50]), x + 28, HORIZON - 14, 12, 16)
    }
  }

  /** Mose schlägt an den Felsen, und das Wasser fließt. */
  function rock(s: State) {
    const x = ROCK + 330 - s.dist
    if (x < -420 || x > W) return
    const flow = water(s)
    for (let y = 0; y < 76; y += 4) {
      const half = 26 + y * 0.36 + Math.floor(hash(y + 9) * 4) * 2
      box('#a8886e', x + 60 - half, HORIZON - 70 + y, half * 2, 4)
      box('#86695c', x + 60 + half * 0.3, HORIZON - 70 + y, half * 0.7, 4)
    }
    if (flow) {
      const fall = Math.min(1, flow * 3) * 50
      box('#4a9ac8', x + 34, HORIZON - 44, 18, fall)
      for (let i = 0; i < 4; i++) box('#d9f1f2', x + 36 + i * 4, HORIZON - 44 + ((hash(i) * 40 + (calm ? 0 : s.frame)) % Math.max(1, fall - 6)), 2, 6)
      box('#4a9ac8', x + 43 - flow * 210, HORIZON + 2, flow * 420, 8)
      for (let i = 0; i < 14; i++) box('#d9f1f2', x + 43 + (hash(i) - 0.5) * flow * 400, HORIZON + 4 + (i % 3) * 2, 10, 2)
    }
    const strike = s.mode === 'parting' && s.modeFrame < 60
    sprite(strike ? 'heroRaised' : 'heroStand', x - 44, HORIZON - 40)
    if (strike) for (let i = 0; i < 12; i++) box('#8d5a34', x - 10 + i * 2, HORIZON - 10 - i * 5, 2, 6)
  }

  function calf(s: State) {
    const x = CALF + 340 - s.dist
    if (x > -200 && x < W + 200) {
      // Leute tanzen um das Kalb (2Mo 32,19)
      for (const [i, dx] of [-66, 74, 112].entries()) sprite(i & 1 ? 'manB' : 'womanB', x + dx, HORIZON - 44 - (calm ? 0 : Math.abs(Math.round(Math.sin(s.frame * 0.1 + i) * 4)) * 2))
      box('#a89a86', x, HORIZON - 18, 60, 20)
      box('#cfc2ac', x - 4, HORIZON - 22, 68, 6)
      sprite('calf', x + 10, HORIZON - 54)
    }
    // Die zerbrochenen Tafeln
    const broken = CALF + 760 - s.dist
    if (broken > -60 && broken < W) for (const [dx, dy, w, h] of [[0, 0, 14, 10], [18, 4, 10, 6], [32, -2, 16, 12], [52, 4, 8, 6]]) {
      box('#a89a86', broken + dx, HORIZON + 4 + dy, w, h)
      box('#d9cfbe', broken + dx, HORIZON + 4 + dy, w, 2)
    }
  }

  /** Gottes Zelt am Ziel, darüber die Wolke. */
  function tent(s: State) {
    const x = TENT + 200 - s.dist
    if (x > W + 60) return
    g.globalAlpha = 0.85
    for (let i = 0, y = view.top; y < 48; y += 10, i++) {
      const sway = calm ? 0 : Math.round(Math.sin(s.frame * 0.03 + i)) * 2
      box('#ffffff', x + 60 - hash(i) * 14 + sway, y, 70 + hash(i + 5) * 20, 10)
      box('#ffe9a0', x + 76 + sway, y, 34, 10)
    }
    g.globalAlpha = 1
    box('#8c2f35', x, 50, 190, 14)
    box('#c2453d', x - 6, 46, 202, 6)
    ;['#35568f', '#66518f', '#c2453d', '#efe9dc'].forEach((color, k) => {
      for (let i = k; i < 16; i += 4) box(color, x + i * 12, 64, 12, HORIZON - 60)
    })
    for (let i = 0; i < 6; i++) box('#e9b44c', x - 2 + i * 38, 60, 4, HORIZON - 56)
  }

  /** Der Korb zeigt, wie viel Manna schon darin ist. */
  function basket(s: State) {
    const got = s.sparks.filter(k => k.got).length
    const fill = Math.min(1.5, got / s.chapter.ration!.enough)
    const x = s.x + 26
    const y = s.y + 22
    for (let i = 0; i < Math.ceil(fill * 5); i++) box(i & 1 ? '#fffaf0' : '#e8dcc0', x + 2 + (i % 3) * 5, y - 4 - Math.floor(i / 3) * 4, 6, 6)
    box('#8d5a34', x, y, 20, 12)
    box('#c98d4e', x, y, 20, 2)
    box('#c98d4e', x + 2, y + 6, 16, 2)
  }

  function people(s: State) {
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    sprite(`child${frame}`, s.x - 40, follower(s, 40) + 16)
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    sprite(`israelite${frame}`, s.x, s.y)
    basket(s)
  }

  return {
    pit: '#2a1c2e',
    back(s) {
      const dark = storm(s)
      const late = clamp((s.dist - PEAK) / 2500)
      bands(HAZE.map((color, i) => mix(mixRGB(color, BLUE[i], late), STORM[i], dark)))
      clouds(s.dist, 0.8 * (1 - dark))
      hills(s.dist, 0.8, [land(s, [206, 164, 128]), land(s, [198, 146, 104])])
      mountain(s)
      ground(s.dist, land(s, [204, 156, 104]), land(s, [238, 204, 148]), -10, W + 10)
      camp(s)
      rock(s)
      calf(s)
      tent(s)
      // Was im Einstieg am Boden liegt, wandert mit jedem Tippen in den Korb.
      if (s.mode === 'title') for (let i = s.taps * 6; i < 18; i++) box(i & 1 ? '#fffaf0' : '#e8dcc0', 210 + i * 14, GROUND - 8 + (i % 3) * 3, 6, 4)
      if (s.mode === 'title') for (let i = 0; i < s.taps * 3; i++) box('#fffaf0', s.x + 28 + (i % 3) * 5, s.y + 18 - Math.floor(i / 3) * 4, 6, 6)
    },
    platform(s, { x, w, y }) {
      const inPit = s.pits.some(p => x > p.x && x < p.x + p.w)
      box(land(s, [150, 108, 84]), x + 4, y + 6, w - 8, (inPit ? view.bottom : HORIZON + 6) - y - 6)
      for (let dx = 12; dx < w - 20; dx += 38) box(land(s, [126, 88, 74]), x + dx, y + 14 + (dx % 3) * 6, 16, 4)
      box(land(s, [198, 154, 112]), x, y, w, 8)
      box(land(s, [226, 188, 140]), x, y, w, 2)
    },
    front: people,
  }
}
