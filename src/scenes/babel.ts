import { FAR_END, TOWER, TOWN } from '../chapters/babel.ts'
import { ACTION_TAPS, HERO_X, W, follower, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

/** Zeichen in den Sprechblasen, 5 × 4 Punkte. Das erste ist ein Ziegel, den alle verstehen. */
export const SIGNS = [
  ['#####', '#.#.#', '#####', '.....'],
  ['#.#.#', '.###.', '#...#', '.###.'],
  ['..#..', '#####', '..#.#', '###..'],
  ['##.##', '#...#', '..#..', '##.##'],
  ['.#.#.', '#.#.#', '.#.#.', '#...#'],
  ['####.', '...#.', '.###.', '.#..#'],
]
const FLOORS = 7
const FLOOR_H = 18

export function babelScene({ g, calm, view, box, bands, stars, clouds, hills, tree, ground, sprite }: Painter): Scene {
  const confused = (s: State) => s.seaOpen || s.mode === 'parting'

  function bubble(x: number, y: number, sign: number) {
    box('#fff3d0', x, y, 18, 14)
    box('#fff3d0', x + 4, y + 14, 4, 4)
    SIGNS[sign].forEach((row, dy) => [...row].forEach((dot, dx) => {
      if (dot === '#') box('#2a1a2e', x + 4 + dx * 2, y + 3 + dy * 2, 2, 2)
    }))
  }

  /** Der Turm steht weit hinten und wächst, bis die Sprachen verwirrt sind. */
  function tower(s: State, evening: number) {
    const x = 420 + (TOWER - s.dist) * 0.012
    const built = 1 + clamp(s.dist / TOWER) * (FLOORS - 1.4)
    const shade = (color: RGB) => mix(color, [62, 48, 88], evening * 0.75)
    for (let i = 0; i < Math.ceil(built); i++) {
      const half = 112 - i * 13
      const part = Math.min(1, built - i)
      const y = HORIZON - i * FLOOR_H
      // Die oberste Lage ist noch nicht fertig.
      const right = Math.round((half * 2 * part) / 4) * 4
      box(shade([196, 132, 88]), x - half, y - FLOOR_H, right, FLOOR_H)
      box(shade([222, 164, 112]), x - half, y - FLOOR_H, right, 4)
      if (part === 1) box(shade([158, 100, 74]), x + half - 18, y - FLOOR_H + 4, 18, FLOOR_H - 4)
      for (let dx = 12; dx < right - 22; dx += 20) box(shade([112, 70, 62]), x - half + dx, y - 10, 6, 10)
    }
    // Kleine Arbeiter tragen Ziegel, solange gebaut wird.
    if (confused(s)) return
    for (let i = 0; i < 6; i++) {
      const floor = i % Math.floor(built)
      const half = 96 - floor * 13
      const dx = ((calm ? 0 : s.frame * 0.3) + hash(i) * 200) % (half * 2) - half
      const y = HORIZON - floor * FLOOR_H - FLOOR_H - 6
      box('#4a2f33', x + dx, y, 2, 6)
      box('#e08e55', x + dx - 2, y - 2, 6, 2)
    }
  }

  /** Brennöfen am Anfang, Häuser in der Stadt, dann nur noch Büsche und Bäume. */
  function props(s: State) {
    for (let i = Math.floor((s.dist - 100) / 190); i * 190 < s.dist + W; i++) {
      const at = i * 190 + hash(i) * 60
      const x = at - s.dist
      if (at < 480) continue
      if (at < TOWN + 300) {
        box('#a8705c', x, HORIZON - 24, 40, 26)
        box('#a8705c', x + 6, HORIZON - 32, 28, 8)
        box('#2d1c33', x + 12, HORIZON - 14, 16, 16)
        box('#f79a3c', x + 14, HORIZON - 6, 12, 8)
        for (let k = 0; k < 3; k++) {
          g.globalAlpha = 0.5 - k * 0.14
          box('#e8e0d8', x + 14 + k * 4 + (calm ? 0 : Math.round(Math.sin(s.frame * 0.04 + k)) * 2), HORIZON - 44 - k * 12, 12 + k * 4, 8)
        }
        g.globalAlpha = 1
      } else if (at < TOWER + 500) {
        const h = 26 + Math.floor(hash(i + 3) * 4) * 4
        box('#c08a68', x, HORIZON - h, 70, h + 2)
        box('#d9a67e', x, HORIZON - h, 70, 4)
        box('#5a3a40', x + 12, HORIZON - 18, 14, 20)
        box('#5a3a40', x + 44, HORIZON - h + 10, 10, 8)
      } else if (hash(i) > 0.4) tree(x, 1, i)
    }
  }

  /** Leute auf der Baustelle. Erst reden alle gleich, dann jeder anders, und sie ziehen fort. */
  function crowd(s: State) {
    for (let i = Math.floor((s.dist - 700) / 260); i * 260 < s.dist + W + 400; i++) {
      const at = i * 260 + 130
      if (at < 560) continue
      const leaving = s.seaOpen && at > TOWER
      const x = at - s.dist + (leaving ? (i & 1 ? 1 : -1) * (s.dist - at + 400) * 0.25 : 0)
      if (x < -50 || x > W) continue
      const who = i & 1 ? 'woman' : 'man'
      const leg = leaving && Math.floor(s.frame / 6) % 2 ? 'A' : 'B'
      // Blasser, damit die Spielfigur vorne auffällt
      g.globalAlpha = 0.65
      sprite(`${who}${leg}`, x, HORIZON - 42)
      g.globalAlpha = 1
      if ((Math.floor(s.frame / 90) + i) % 3) bubble(x + 10, HORIZON - 64, confused(s) ? 1 + Math.floor(hash(i) * 5) : 0)
    }
  }

  /** Die Mauer, an der man selbst mitbaut. */
  function wall(s: State) {
    const x = 270 - s.dist
    if (x < -160) return
    const next = s.mode === 'title' && s.chapter.intro[s.line].action && (calm || s.frame % 40 < 24)
    for (let row = 0; row < 2 + ACTION_TAPS; row++) {
      const waiting = row >= 2 + s.taps
      if (waiting && !(next && row === 2 + s.taps)) return
      for (let i = 0; i < 4; i++) {
        const dx = i * 34 + (row & 1) * 10
        box(waiting ? '#ffe08a' : '#c8693c', x + dx, 122 - row * 14, 32, 12)
        if (!waiting) box('#e08e55', x + dx, 122 - row * 14, 32, 2)
      }
    }
  }

  function people(s: State) {
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    // Der Freund versteht nichts mehr und geht nach der Verwirrung eigene Wege.
    const behind = 42 + (s.seaOpen ? Math.max(0, s.dist - TOWER - 700) * 0.15 : 0)
    if (behind < HERO_X + 50) {
      const y = follower(s, Math.min(behind, 200))
      sprite(`mason${frame}`, s.x - behind, y)
      if (confused(s)) bubble(s.x - behind + 6, y - 22, 3)
    }
    if (s.mode === 'parting') bubble(s.x + 8, s.y - 22, 1 + (calm ? 0 : Math.floor(s.frame / 40) % 5))
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    sprite(`builder${frame}`, s.x, s.y)
  }

  return {
    back(s) {
      const gold = clamp((s.dist - TOWN) / (TOWER - TOWN)) * 0.6
      const evening = clamp((s.dist - TOWER - 1500) / (FAR_END - TOWER - 3000))
      bands(BLUE.map((color, i) => mix(mixRGB(color, DAWN[i], gold), NIGHT[i], evening)))
      if (evening > 0.5) {
        g.globalAlpha = evening * 2 - 1
        stars(s.frame)
        g.globalAlpha = 1
      }
      const land = (color: RGB) => mix(color, [64, 54, 92], evening * 0.7)
      hills(s.dist, 0.5, [land([190, 170, 140]), land([186, 158, 110])])
      tower(s, evening)
      clouds(s.dist, 0.9 - evening * 0.7)
      ground(s.dist, land([198, 156, 102]), land([232, 196, 136]), -10, W + 10)
      props(s)
      crowd(s)
      wall(s)
      // Abendlicht über allem, was hinten steht
      g.globalAlpha = evening * 0.3
      box('#181436', 0, view.top, W, view.bottom - view.top)
      g.globalAlpha = 1
    },
    platform(s, { x, w, y }) {
      // Gemauerte Stockwerke, vom Boden bis zur Stufe
      const bottom = s.pits.some(p => x > p.x && x < p.x + p.w) ? view.bottom : HORIZON + 6
      box('#b5654a', x + 4, y + 6, w - 8, bottom - y - 6)
      for (let row = 0, at = y + 16; at < bottom; row++, at += 12) {
        box('#8c4a3a', x + 4, at, w - 8, 2)
        for (let dx = row & 1 ? 14 : 26; dx < w - 8; dx += 24) box('#8c4a3a', x + dx, at - 10, 2, 10)
      }
      box('#d98a62', x, y, w, 8)
    },
    front: people,
  }
}
