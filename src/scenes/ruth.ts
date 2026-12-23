import { EVENING, FIELD, MORNING, PROMISED, TOWN } from '../chapters/ruth.ts'
import { W, follower, gathered, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

export function ruthScene({ g, calm, view, box, bands, stars, clouds, hills, tree, ground, sprite }: Painter): Scene {
  /** Abends wird es ganz dunkel, dahinter springt der Weg zurück zum Morgen. */
  const dusk = (s: State) => s.mode !== 'run' ? 0 : s.dist > EVENING ? clamp(1 - (s.dist - EVENING) / 80) : s.dist > MORNING - 260
    ? clamp(1 - Math.min(Math.abs(s.dist - MORNING), Math.abs(s.dist - EVENING)) / 240) : 0
  const late = (s: State) => clamp((s.dist - PROMISED) / 3500)
  const field = (s: State) => clamp((s.dist - FIELD + 1500) / 1500) * (1 - clamp((s.dist - TOWN) / 1200))

  function barley(s: State) {
    for (let row = 0; row < 2; row++) for (let i = Math.floor((s.dist - 20) / 11); i * 11 < s.dist + W; i++) {
      const at = i * 11 + hash(i + row * 50) * 6
      if (at < FIELD + 60 || at > TOWN + 500) continue
      const x = at - s.dist
      const h = 22 - row * 6 + Math.floor(hash(i + 4) * 4) * 2
      const sway = calm ? 0 : Math.round(Math.sin(s.frame * 0.04 + at * 0.015)) * 2
      box(row ? '#b08a34' : '#96722c', x, HORIZON + 4 - h, 2, h)
      box(row ? '#f0c850' : '#d8a93c', x - 2 + sway, HORIZON - 4 - h, 4, 10)
    }
    // Arbeiter mit Sichel
    for (let i = 0; i < 20; i++) {
      const at = FIELD + 520 + i * 430
      const x = at - s.dist
      if (at > TOWN || x < -60 || x > W) continue
      const bow = calm ? 0 : Math.round(Math.sin(s.frame * 0.06 + i)) * 2
      sprite(i % 3 ? 'builderB' : 'manB', x, HORIZON - 46 + bow)
      sprite('sickle', x + 30, HORIZON - 34 + bow * 2)
    }
  }

  function houses(s: State) {
    const scroll = s.dist * 0.5
    for (let i = Math.floor((scroll - 120) / 96); i * 96 < scroll + W; i++) {
      const x = i * 96 + hash(i) * 20 - scroll
      if (x < W - (s.dist - TOWN) * 0.5) continue
      const h = 36 + Math.floor(hash(i + 2) * 5) * 8
      const wall = (color: RGB) => mix(color, [84, 66, 104], late(s) * 0.45)
      box(wall([214, 180, 134]), x, HORIZON - h, 84, h + 2)
      box(wall([178, 140, 104]), x + 68, HORIZON - h, 16, h + 2)
      box(wall([236, 208, 160]), x - 2, HORIZON - h - 4, 88, 6)
      box(wall([92, 60, 58]), x + 14, HORIZON - 24, 16, 26)
      box(late(s) > 0.4 ? '#ffd873' : wall([92, 60, 58]), x + 44, HORIZON - h + 12, 12, 12)
    }
  }

  /** Im Einstieg wächst mit jedem Tippen das Reisebündel. */
  function packing(s: State) {
    if (s.mode !== 'title') return
    sprite('noomiB', 250, 92)
    if (s.taps) {
      const size = 14 + s.taps * 8
      box('#c2453d', 330 - size / 2, 138 - size, size, size)
      box('#8c2f35', 330 + size / 4, 138 - size, size / 4, size)
      box('#e9b44c', 330 - size / 2, 138 - size * 0.65, size, 3)
      box('#c2453d', 325, 132 - size, 10, 8)
    }
    for (let i = s.taps; i < 3; i++) box(['#9fd4e0', '#e9b44c', '#efe9dc'][i], 380 + i * 34, 126, 24, 10)
  }

  function sheafOnArm(s: State) {
    const ears = Math.min(12, Math.ceil(gathered(s) / 2))
    if (s.dist > TOWN + 600) return
    for (let i = 0; i < ears; i++) {
      box('#b08a34', s.x + 28 + (i % 6) * 2, s.y + 20 - Math.floor(i / 6) * 4, 2, 18)
      box('#f0c850', s.x + 26 + (i % 6) * 3, s.y + 12 - Math.floor(i / 6) * 6, 4, 10)
    }
    if (ears) box('#8d5a34', s.x + 26, s.y + 30, 16, 4)
  }

  function people(s: State) {
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    if (s.mode !== 'title' && s.dist < FIELD + 300) sprite(`noomi${frame}`, s.x - 44, follower(s, 44))
    if (s.dist > PROMISED) sprite(`boas${frame}`, s.x - 44, follower(s, 44))
    if (s.mode === 'end') {
      // Noomi hält den kleinen Obed im Arm (Rut 4,16).
      sprite('noomiB', 250, 92)
      box('#efe9dc', 274, 114, 20, 10)
      box('#c98a5c', 290, 112, 8, 8)
    }
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    sprite(`rut${frame}`, s.x, s.y)
    sheafOnArm(s)
  }

  return {
    pit: '#33222c',
    back(s) {
      const gold = field(s)
      const evening = late(s)
      bands(BLUE.map((color, i) => mix(mixRGB(color, DAWN[i], gold * 0.35), i < 2 ? NIGHT[i + 1] : DAWN[i], evening)))
      if (evening > 0.5) {
        g.globalAlpha = (evening - 0.5) * 2
        stars(s.frame)
        g.globalAlpha = 1
      }
      clouds(s.dist, 0.8 * (1 - evening))
      const land = (moab: RGB, judah: RGB) => mix(mixRGB(moab, judah, clamp((s.dist - 4500) / 3500)), [84, 66, 104], evening * 0.5)
      hills(s.dist, 1, [land([196, 150, 134], [172, 172, 120]), land([180, 124, 102], [150, 158, 88])])
      if (s.dist > TOWN) houses(s)
      ground(s.dist, land([186, 136, 100], [172, 140, 78]), land([222, 176, 130], [226, 194, 110]), -10, W + 10)
      for (let i = Math.floor((s.dist - 60) / 210); i * 210 < s.dist + W; i++) {
        const at = i * 210 + hash(i) * 90
        if (at > 5000 && at < FIELD - 40) tree(at - s.dist, 1, i)
      }
      barley(s)
      packing(s)
      const dark = dusk(s)
      if (dark) {
        g.globalAlpha = dark
        box('#1b1740', -10, view.top, W + 20, view.bottom - view.top)
        g.globalAlpha = 1
      }
    },
    platform(s, { x, w, y }) {
      const inPit = s.pits.some(p => x > p.x && x < p.x + p.w)
      box('#b08a68', x + 4, y + 6, w - 8, (inPit ? view.bottom : HORIZON + 6) - y - 6)
      for (let dx = 12; dx < w - 20; dx += 34) box('#97745a', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      if (!inPit) for (let dx = 40; dx < w - 40; dx += 90) box('#5a3a40', x + dx, HORIZON - 20, 14, 26)
      box('#dcb88c', x, y, w, 8)
      box('#f0d4aa', x, y, w, 2)
    },
    front: people,
  }
}
