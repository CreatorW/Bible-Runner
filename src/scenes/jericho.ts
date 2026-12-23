import { DAYS, FALL, JORDAN } from '../chapters/jericho.ts'
import { PART_FRAMES, W, follower, type State } from '../game.ts'
import { BLUE, HORIZON, NIGHT, clamp, hash, mix, type Painter, type RGB, type Scene } from '../paint.ts'

/** Ufer des Jordans als Strecke und seine Breite. */
const SHORE = JORDAN + 240
const WIDTH = 760
/** Die Mauer liegt weiter hinten und zieht langsamer vorbei. */
const WALL_SPEED = 0.55
const LAP = 600

export function jerichoScene({ g, calm, view, box, bands, stars, clouds, hills, tree, ground, sprite }: Painter): Scene {
  /** Zwischen zwei Tagen wird es kurz dunkel. */
  const night = (s: State) => s.mode === 'end' ? 0 : Math.max(0, ...DAYS.slice(1).map(at => 1 - Math.abs(s.dist - at + 120) / 330)) * 0.85
  const shade = (s: State, color: RGB) => mix(color, [44, 44, 84], night(s) * 0.7)
  /** 1: Das Flussbett ist trocken. */
  const open = (s: State) => s.mode === 'parting' ? clamp((s.modeFrame - 40) / (PART_FRAMES - 70)) : s.seaOpen ? 1 : 0

  /** Rahabs Haus, auf dem Dach liegen die Kundschafter unter Flachs. */
  function rahabsHouse(s: State) {
    const x = 290
    sprite('rahabB', x - 40, 60)
    for (const [i, dx] of [40, 104].entries()) sprite(i ? 'builderB' : 'manB', x + dx, 40)
    box('#c99a6a', x - 50, 84, 230, 54)
    box('#e0b684', x - 50, 80, 230, 8)
    box('#a5754f', x + 164, 88, 16, 50)
    box('#5a3a40', x + 54, 100, 26, 38)
    box('#5a3a40', x + 112, 98, 20, 20)
    for (let i = 0; i < s.taps * 8; i++) {
      const row = Math.floor(i / 12)
      box(['#b9b36a', '#9a9850', '#d2cb86'][i % 3], x + 30 + (i % 12) * 10 - (row & 1) * 5, 74 - row * 14, 22, 6)
      box('#7f8fd0', x + 34 + (i % 12) * 10, 70 - row * 14, 4, 4)
    }
  }

  function river(s: State) {
    const x0 = Math.max(-10, SHORE - s.dist)
    const x1 = Math.min(W + 10, SHORE + WIDTH - s.dist)
    if (x0 >= W || x1 <= 0) return
    const dry = open(s)
    ground(s.dist, '#b09468', '#d8bc88', x0, x1)
    // Weiter oben steht das Wasser wie ein Wall (Jos 3,16).
    const top = HORIZON - 4 - dry * 44
    for (let i = Math.floor((s.dist + x0) / 16); i * 16 < s.dist + x1; i++) {
      const left = Math.max(x0, i * 16 - s.dist)
      const w = Math.min(x1, (i + 1) * 16 - s.dist) - left
      if (w <= 0) continue
      const y = top + Math.round(Math.sin(i * 0.7 + (calm ? 0 : s.frame * 0.06)) * 1.5) * 2
      box('#3f8fb8', left, y, w, HORIZON - y)
      box('#d9f1f2', left, y, w, 4)
      if (dry > 0.5) box('#6db8d0', left + 6, y + 8 + ((hash(i) * 30 + (calm ? 0 : s.frame)) % 28), 2, 8)
      // Davor sinkt der Wasserspiegel, bis das Flussbett frei liegt.
      if (dry < 1) {
        g.globalAlpha = 1 - dry
        box('#3f8fb8', left, HORIZON, w, view.bottom - HORIZON)
        box('#7cc4d8', left, HORIZON + 6 + ((i * 7) % 5) * 4, w * 0.6, 2)
        g.globalAlpha = 1
      }
    }
    // Priester mit der Bundeslade stehen mitten im Fluss.
    if (dry === 1) ark(SHORE + WIDTH / 2 - s.dist, HORIZON - 44, HORIZON - 44, 'B')
  }

  /** Zwei Priester tragen die Lade an Stangen. */
  function ark(x: number, back: number, front: number, leg: 'A' | 'B') {
    sprite(`priest${leg}`, x - 44, back)
    sprite(`priest${leg === 'A' ? 'B' : 'A'}`, x + 24, front)
    box('#b0713f', x - 22, (back + front) / 2 + 26, 60, 4)
    sprite('covenantArk', x - 4, (back + front) / 2 + 10)
  }

  /** Die Stadtmauer: Jede Runde kommt man an Tor und Rahabs Fenster vorbei. */
  function wall(s: State) {
    const scroll = (s.dist - FALL) * WALL_SPEED
    const edge = W - (s.dist - 8800) * WALL_SPEED
    if (edge > W) return
    const fallen = s.mode === 'end' ? s.modeFrame - 40 : 0
    /** So tief ist ein Mauerstück schon gestürzt. */
    const drop = (i: number) => fallen <= 0 ? 0 : clamp((fallen - hash(i) * 50) / 45) ** 2
    for (let i = Math.floor(scroll / 20); i * 20 - scroll < W; i++) {
      const x = i * 20 - scroll
      if (x < edge) continue
      const at = ((i * 20) % LAP + LAP) % LAP
      const home = at >= 220 && at < 320
      const tower = at % 200 < 60
      const down = home ? 0 : drop(i)
      const h = (tower ? 98 : 78) * (1 - down) + down * (6 + hash(i + 8) * 14)
      const top = HORIZON + 4 - h
      box(shade(s, tower ? [206, 158, 108] : [190, 142, 96]), x, top, 20, h)
      if (!down) box(shade(s, [222, 178, 126]), x, top - 8, 12, 10)
      for (let y = 14, row = 0; y < h - 6; y += 14, row++) box(shade(s, [164, 118, 82]), x + ((row + i) & 1) * 10, top + y, 10, 2)
      if (at >= 460 && at < 520 && !down) box(shade(s, [90, 58, 52]), x, HORIZON - 40, 20, 44)
    }
    // Rahabs Fenster mit der roten Schnur
    for (let x = Math.floor(scroll / LAP) * LAP + 258 - scroll; x < W; x += LAP) {
      if (x < edge) continue
      box(shade(s, [70, 44, 52]), x, 62, 24, 22)
      box('#d8433f', x + 10, 76, 4, 34)
      if (fallen > 100) sprite('rahabB', x - 10, HORIZON - 44)
    }
    if (fallen > 0 && fallen < 170) for (let i = 0; i < 50; i++) {
      g.globalAlpha = 0.6 * (1 - fallen / 170)
      const size = 20 + hash(i + 3) * 30
      box('#e6cfa8', hash(i) * W - size / 2, HORIZON - hash(i + 30) * Math.min(100, fallen) - size / 2, size, size * 0.7)
    }
    g.globalAlpha = 1
  }

  function people(s: State) {
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    if (s.dist < JORDAN + WIDTH) {
      sprite(`woman${frame}`, s.x - 78, follower(s, 78))
      sprite(`man${frame}`, s.x - 40, follower(s, 40))
    } else ark(s.x - 74, follower(s, 118), follower(s, 50), frame)
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    sprite(`joshua${frame}`, s.x, s.y)
  }

  return {
    pit: '#2c2030',
    back(s) {
      const dark = night(s)
      bands(BLUE.map((color, i) => mix(color, NIGHT[i], dark)))
      if (dark > 0.4) {
        g.globalAlpha = dark
        stars(s.frame)
        g.globalAlpha = 1
      }
      clouds(s.dist, 0.9 * (1 - dark))
      hills(s.dist, 1, [shade(s, [172, 168, 142]), shade(s, [152, 160, 104])])
      wall(s)
      ground(s.dist, shade(s, [176, 146, 92]), shade(s, [220, 194, 128]), -10, W + 10)
      // Jericho heißt auch Palmenstadt (5Mo 34,3), am Fluss ist es grün.
      for (let i = Math.floor((s.dist - 60) / 190); i * 190 < s.dist + W; i++) {
        const at = i * 190 + hash(i) * 80
        if (at > 620 && (at < SHORE - 50 || (at > SHORE + WIDTH + 20 && at < 9600)) && hash(i + 40) > 0.3) tree(at - s.dist, 1, i)
      }
      river(s)
      if (s.mode === 'title') rahabsHouse(s)
    },
    platform(s, { x, w, y }) {
      box('#8f7a62', x + 4, y + 6, w - 8, view.bottom - y)
      for (let dx = 12; dx < w - 20; dx += 34) box('#7a6654', x + dx, y + 14 + (dx % 3) * 6, 16, 4)
      box('#b8a07e', x, y, w, 8)
      box('#d6c29c', x, y, w, 2)
    },
    front: people,
  }
}
