import { ABOARD, ASHORE, CALM, FULL, HEALING, MEADOW } from '../chapters/ministry.ts'
import { ACTION_TAPS, HERO_X, SERVE_BUSY, W, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const DUSK: RGB[] = [[36, 40, 74], [54, 60, 96], [78, 82, 116], [110, 104, 128]]
const PEOPLE = ['womanB', 'manB', 'masonB', 'noomiB', 'esauB'] as const

export function ministryScene({ g, calm, view, box, bands, clouds, hills, tree, ground, sprite, rainfall }: Painter): Scene {
  const storm = (s: State) => {
    if (s.dist > CALM || s.seaOpen) return 0
    return clamp((s.dist - ABOARD - 700) / 1200) * (s.mode === 'parting' ? 1 - clamp((s.modeFrame - 50) / 50) : 1)
  }
  const sailing = (s: State) => s.dist >= ABOARD && s.dist <= ASHORE && !(s.dist === ABOARD && s.mode === 'quiz')

  /** Wasser von `top` abwärts, mit mehr Seegang bei `rough`. */
  function water(s: State, top: number, bottom: number, rough: number) {
    box(mix([84, 156, 190], [42, 66, 104], rough), 0, top, W, bottom - top)
    const t = calm ? 0 : s.frame
    for (let i = 0; i < 26; i++) {
      const y = top + 4 + hash(i) * (bottom - top - 6)
      const x = (((hash(i + 40) * 700 - s.dist * 0.5 - t * (0.2 + rough)) % 700) + 700) % 700 - 60
      box(mix([176, 220, 230], [110, 140, 176], rough), x, y, 14 + (i % 4) * 8, 2)
    }
  }

  /** Die Wasserfläche, über die das Boot fährt */
  function lake(s: State) {
    const x0 = Math.max(0, HERO_X + ABOARD + 50 - s.dist)
    const x1 = Math.min(W, HERO_X + ASHORE + 40 - s.dist)
    if (x0 >= W || x1 <= 0) return
    const rough = storm(s)
    const t = calm ? 0 : s.frame
    box(mix([58, 128, 170], [34, 56, 96], rough), x0, HORIZON, x1 - x0, view.bottom - HORIZON)
    for (let x = x0; x < x1; x += 8) {
      const h = Math.round(((Math.sin((x + s.dist + t) * 0.05) + 1) * (1 + rough * 4)) / 2) * 2
      box(mix([58, 128, 170], [34, 56, 96], rough), x, HORIZON - h, 8, h + 2)
      box(mix([186, 226, 234], [130, 160, 190], rough), x, HORIZON - h, 8, 2)
    }
    for (let row = 0, y = HORIZON + 14; y < view.bottom; row++, y += 12) for (let i = Math.floor(s.dist / 60); i * 60 < s.dist + W; i++) {
      const x = i * 60 + (row & 1) * 30 + hash(i + row) * 14 - s.dist
      if (x > x0 && x < x1 - 20) box(mix([98, 164, 196], [60, 88, 130], rough), x, y, 20, 2)
    }
  }

  /** Das Boot. Hinten schläft Jesus, bis er den Sturm stillt. `x`, `y` ist der Platz von Andreas. */
  function boat(s: State, x: number, y: number, crew: boolean) {
    if (crew) {
      const awake = s.dist > CALM || s.seaOpen || s.mode === 'parting'
      sprite('masonB', x - 34, y + 2)
      if (awake) sprite('jesusB', x - 72, y - 2)
      else {
        box('#c2453d', x - 82, y + 22, 12, 10)
        box('#5b3a2e', x - 78, y + 16, 12, 6)
        box('#c98a5c', x - 72, y + 18, 8, 10)
        box('#efe9dc', x - 64, y + 18, 30, 12)
        box('#a89a86', x - 58, y + 24, 22, 2)
      }
    }
    for (let k = 0; k < 6; k++) box(k < 2 ? '#b0713f' : k & 1 ? '#8d5a34' : '#7d4e2e', x - 92 + k * 4, y + 28 + k * 4, 136 - k * 9, 4)
    box('#8d5a34', x + 40, y + 20, 8, 12)
    box('#8d5a34', x - 96, y + 20, 8, 12)
  }

  function fishing(s: State) {
    if (s.mode !== 'title') return
    sprite('masonB', s.x - 46, 92)
    // Mit jedem Tippen fliegt das Netz weiter hinaus.
    const x = 230 + s.taps * 56
    const y = HORIZON - 34 + (s.taps ? s.taps * 5 : 16)
    const r = 10 + s.taps * 9
    for (let i = 0; i < 24; i++) box('#d9cfbe', s.x + 34 + ((x - s.x - 34) * i) / 24, 118 + ((y - 118) * i) / 24 - Math.sin((i / 24) * Math.PI) * 14, 2, 2)
    for (let dx = -r; dx <= r; dx += 6) for (let dy = -r / 2; dy <= r / 2; dy += 5) if ((dx / r) ** 2 + (dy / (r / 2)) ** 2 <= 1) box((dx + dy) % 2 ? '#efe9dc' : '#cfc2ac', x + dx, y + dy, 3, 3)
    for (let i = 0; i < s.taps * 2; i++) sprite('smallFish', x - 26 + (i % 3) * 18, y - 12 + Math.floor(i / 3) * 8 + (calm ? 0 : Math.round(Math.sin(s.frame * 0.1 + i)) * 2))
    if (s.taps === ACTION_TAPS) box('#fff3c4', x - r, y - r / 2 - 6, r * 2, 2)
  }

  function healing(s: State) {
    const x = HEALING + 320 - s.dist
    if (x < -160 || x > W + 60) return
    sprite('jesusB', x, HORIZON - 44)
    for (const [i, dx] of [38, 70, 102, -40].entries()) {
      const hop = calm || i ? 0 : Math.abs(Math.round(Math.sin(s.frame * 0.12) * 5)) * 2
      sprite(i === 2 ? 'childB' : PEOPLE[i], x + dx, HORIZON - (i === 2 ? 28 : 42) - hop)
    }
  }

  /** Die Menge sitzt im grünen Gras (Mk 6,39), halb davon verdeckt. */
  function crowd(s: State) {
    // Beim Austeilen tritt die Menge zurück, damit die Gäste auffallen.
    g.globalAlpha = 1 - clamp((s.dist - MEADOW + 300) / 300) * 0.6
    for (let i = Math.floor((s.dist - 60) / 52); i * 52 < s.dist + W; i++) {
      const at = i * 52 + hash(i) * 20
      if (at > 18900 && at < FULL + 480) sprite(hash(i + 3) > 0.75 ? 'childB' : PEOPLE[Math.floor(hash(i) * 5)], at - s.dist, HORIZON - 26 - Math.floor(hash(i + 8) * 3) * 6)
    }
    g.globalAlpha = 1
  }

  function guests(s: State) {
    const { guests } = s.chapter.serve!
    guests.forEach((at, i) => {
      const x = HERO_X + at - s.dist + 34
      if (x < -50 || x > W) return
      const fed = s.fed[i]
      const child = i % 3 === 2
      const y = HORIZON - (child ? 24 : 32)
      sprite(child ? 'childB' : PEOPLE[i % 5], x, y)
      box('#6d9a48', x - 4, HORIZON + 6, 44, 10)
      box('#8fb85c', x - 4, HORIZON + 6, 44, 2)
      const flying = fed === 1 && s.busy > SERVE_BUSY - 12 && Math.abs(at - s.dist) < 60
      if (fed && !flying) box('#e0a860', x + 22, y + 18, 12, 7)
      if (fed || s.mode !== 'serve') return
      const near = Math.abs(at - s.dist) <= 32
      box('#181436', x - 2, y - 26, 28, 20)
      box(near ? '#ffe08a' : '#efe9dc', x, y - 24, 24, 16)
      box('#c98d4e', x + 6, y - 19, 12, 7)
      box('#e0a860', x + 6, y - 19, 12, 3)
    })
    if (s.mode === 'serve' && s.busy > SERVE_BUSY - 12) {
      const t = (SERVE_BUSY - s.busy) / 12
      box('#e0a860', s.x + 32 + t * 26, s.y + 22 - Math.sin(t * Math.PI) * 14, 12, 7)
    }
  }

  function feast(s: State) {
    const x = MEADOW + HERO_X + 90 - s.dist
    if (x > -60 && x < W) sprite('jesusB', x, HORIZON - 50)
    // Zwölf Körbe
    for (let i = 0; i < 12; i++) {
      const bx = FULL + 40 + (i % 6) * 34 + (i > 5 ? 17 : 0) - s.dist
      if (bx < W) sprite('basket', bx, HORIZON - 18 - (i > 5 ? 0 : 14))
    }
  }

  return {
    back(s) {
      const rough = storm(s)
      const atSea = clamp((s.dist - ABOARD) / 900) * (1 - clamp((s.dist - ASHORE) / 700))
      const late = clamp((s.dist - 22500) / 3000)
      bands(BLUE.map((color, i) => mix(mixRGB(color, DAWN[i], Math.max(late * 0.7, (atSea - rough) * 0.6)), DUSK[i], rough)))
      clouds(s.dist, 0.85 - rough * 0.4)
      const land = (color: RGB) => mix(color, [52, 60, 92], rough * 0.8)
      hills(s.dist, 1, [land([150, 178, 150]), land([112, 158, 104])])
      const shore = 1 - clamp((s.dist - ASHORE - 200) / 900)
      if (shore) {
        g.globalAlpha = shore
        water(s, HORIZON - 40, HORIZON + 2, rough)
        g.globalAlpha = 1
      }
      crowd(s)
      ground(s.dist, land(s.dist < ABOARD + 700 ? [206, 184, 134] : [118, 162, 84]), land(s.dist < ABOARD + 700 ? [236, 216, 168] : [158, 200, 110]), -10, W + 10)
      lake(s)
      for (let i = Math.floor((s.dist - 60) / 420); i * 420 < s.dist + W; i++) {
        const at = i * 420 + hash(i) * 160
        if (at > ASHORE + 500 && at < 23000) tree(at - s.dist, 1, i)
      }
      fishing(s)
      healing(s)
      feast(s)
      guests(s)
      if (!sailing(s)) boat(s, (s.dist < ASHORE ? ABOARD : ASHORE) + HERO_X - s.dist, 92, false)
    },
    platform(_, { x, w, y }) {
      box('#8a9a5c', x + 4, y + 6, w - 8, HORIZON - y)
      for (let dx = 12; dx < w - 20; dx += 34) box('#74844c', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      box('#a8cc72', x, y, w, 8)
    },
    front(s) {
      const aboard = sailing(s)
      const running = (s.mode === 'run' && !aboard) || s.mode === 'serve' || (s.mode === 'end' && s.x < 480)
      const frame = running && Math.floor(s.frame / (s.mode === 'serve' ? 10 : 5)) % 2 ? 'A' : 'B'
      const sway = aboard && !s.jumping && !calm ? Math.round(Math.sin(s.frame * 0.08) * storm(s) * 2) : 0
      if (!s.hurt || Math.floor(s.hurt / 5) % 2 === 0) sprite(`andreas${frame}`, s.x, s.y + sway)
      if (aboard) boat(s, s.x, s.y + sway, true)
      if (s.dist >= MEADOW - 100) sprite('basket', s.x + 24, s.y + 20)
      rainfall(s.frame, storm(s))
    },
  }
}
