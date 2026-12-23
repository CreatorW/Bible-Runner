import { EGYPT, FAMINE, PALACE, REUNION } from '../chapters/joseph.ts'
import { ACTION_TAPS, GROUND, HERO_X, PART_FRAMES, W, follower, type State } from '../game.ts'
import { BLUE, HORIZON, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const PALE: RGB[] = [[170, 176, 178], [202, 196, 178], [224, 210, 176], [238, 222, 180]]
/** Hungrige am Weg, abseits der Risse. Mit allem Korn reicht es genau für alle. */
const HUNGRY = [...Array.from({ length: 8 }, (_, i) => FAMINE + 600 + i * 450), 23100]

export function josephScene({ g, calm, view, box, bands, clouds, hills, ground, sprite }: Painter): Scene {
  const sacks = (s: State) => Math.floor(s.sparks.filter(k => k.got).length / s.sparks.length * HUNGRY.length)
  /** Wer so weit links steht, ist schon versorgt. */
  const passed = (s: State, at: number) => at - s.dist < HERO_X + 30
  const dry = (s: State) => clamp((s.dist - FAMINE + 300) / 2500)
  const lush = (s: State) => clamp((s.dist - EGYPT + 400) / 1800) * (1 - dry(s))

  function pyramids(s: State) {
    for (const [at, size] of [[0, 60], [90, 40], [420, 52], [900, 64], [990, 44]]) {
      const x = 700 + at - (s.dist - EGYPT + 1200) * 0.06
      if (s.dist < EGYPT - 1200 || x < -80 || x > W + 80) continue
      for (let y = 0; y < size; y += 4) {
        box('#d8b478', x - y, HORIZON - size + y, y * 2 + 4, 4)
        box('#b48e60', x, HORIZON - size + y, y + 4, 4)
      }
    }
  }

  function fields(s: State) {
    // Der Nil
    if (s.dist > EGYPT - 700) {
      const x = Math.max(-10, EGYPT + 500 - s.dist)
      if (x < W) {
        box(mix([72, 140, 184], [150, 140, 120], dry(s)), x, HORIZON - 8, W + 10 - x, 8)
        box('#c8e2ea', x, HORIZON - 8, W + 10 - x, 2)
      }
    }
    for (let i = Math.floor((s.dist - 40) / 22); i * 22 < s.dist + W; i++) {
      const at = i * 22 + hash(i) * 10
      const x = at - s.dist
      if (at < EGYPT + 700 || hash(i + 9) < 0.25) continue
      if (at < FAMINE + 200) {
        const h = 16 + Math.floor(hash(i + 4) * 4) * 2
        const sway = calm ? 0 : Math.round(Math.sin(s.frame * 0.04 + at * 0.02)) * 2
        box('#a8923c', x, HORIZON + 4 - h, 2, h)
        box('#f0c850', x - 2 + sway, HORIZON - 4 - h, 6, 10)
      } else if (hash(i + 5) > 0.6) for (const [dx, h] of [[0, 8], [4, 12]]) box('#8a7048', x + dx, HORIZON + 4 - h, 2, h)
    }
    // Kornspeicher
    for (let i = 0; i < 40; i++) {
      const at = PALACE + 700 + i * 460
      const x = at - s.dist
      if (x < -90 || x > W) continue
      for (let y = 0; y < 44; y += 4) {
        const half = Math.round(Math.sqrt(1 - ((44 - y) / 46) ** 2) * 14) * 2
        box('#d9a878', x + 30 - half, HORIZON - 40 + y, half * 2, 4)
        box('#b98660', x + 30 + half / 2, HORIZON - 40 + y, half / 2, 4)
      }
      box('#5a3a40', x + 22, HORIZON - 12, 14, 16)
    }
  }

  /** Die Garben aus Josefs Traum: Bei jedem Tippen verneigen sich mehr. */
  function sheaves(s: State) {
    if (s.mode !== 'title') return
    const x = 330
    const sheaf = (cx: number, h: number, bent: boolean) => {
      for (let i = 0; i < h; i += 4) {
        const lean = bent ? Math.round((i * i) / h / 6) * 2 * Math.sign(x - cx) : 0
        const w = i > h * 0.7 ? 18 : i > h * 0.4 ? 10 : 16
        box(i > h * 0.7 ? '#f0c850' : Math.abs(i - h * 0.4) < 4 ? '#8d5a34' : '#c9a23c', cx + lean - w / 2, 136 - i - (bent ? 0 : 4), w, 4)
      }
    }
    sheaf(x, 60, false)
    for (let i = 0; i < 6; i++) {
      const side = i & 1 ? 1 : -1
      const step = i >> 1
      sheaf(x + side * (44 + step * 30), 40, s.taps > step || s.taps === ACTION_TAPS)
    }
  }

  function caravan(s: State) {
    if (s.mode === 'title') return
    const ahead = Math.max(0, s.dist - EGYPT + 800) * 0.4
    for (const [i, x] of [300, 372].entries()) {
      const hop = calm ? 0 : Math.round(Math.sin(s.frame * 0.15 + i * 2)) * 2
      if (x + ahead < W) sprite('camel', x + ahead, HORIZON - 34 - hop)
    }
  }

  /** Sieben fette Kühe, dahinter sieben magere. */
  function cows(s: State) {
    for (let i = 0; i < 14; i++) {
      const x = PALACE + 340 + i * 62 - s.dist
      if (x > -30 && x < W && (s.seaOpen || x > HERO_X + 90)) sprite(i < 7 ? 'cow' : 'thinCow', x, HORIZON - 20 - (calm ? 0 : Math.max(0, Math.sin(s.frame * 0.1 + i)) * 2))
    }
  }

  function hungry(s: State) {
    HUNGRY.forEach((at, i) => {
      const x = at - s.dist
      if (x < -60 || x > W) return
      const fed = passed(s, at) && i < sacks(s)
      sprite(i & 1 ? 'womanB' : 'manB', x, HORIZON - 42)
      box('#fff3d0', x + 8, HORIZON - 70, 28, 28)
      box('#fff3d0', x + 14, HORIZON - 42, 6, 4)
      sprite(fed ? 'heart' : 'bread', x + 10, HORIZON - 68)
      if (fed) sprite('grainSack', x + 38, HORIZON - 18)
    })
  }

  /** Der Wagen mit dem Vorrat fährt mit und wird voller, dann wieder leerer. */
  function wagon(s: State) {
    const left = Math.max(0, sacks(s) - HUNGRY.filter(at => passed(s, at)).length)
    const x = s.x - 74
    const y = follower(s, 60) + 48
    for (let i = 0; i < left; i++) sprite('grainSack', x + (i % 3) * 16 - 2 + (Math.floor(i / 3) % 2) * 4, y - 40 - Math.floor(i / 3) * 14)
    box('#8d5a34', x - 2, y - 20, 58, 8)
    box('#6d4430', x + 50, y - 16, 20, 4)
    for (const dx of [4, 36]) {
      box('#5b3a2e', x + dx, y - 14, 14, 14)
      box('#a5703f', x + dx + 4, y - 10, 6, 6)
    }
  }

  function prison(s: State) {
    if (s.mode !== 'parting') return
    g.globalAlpha = clamp(s.modeFrame / 25) * clamp((PART_FRAMES - s.modeFrame) / 25)
    box('#2b2740', -10, view.top, W + 20, GROUND - view.top)
    for (let row = 0, y = view.top; y < GROUND; y += 16, row++) {
      for (let x = (row & 1) * 22 - 44; x < W; x += 44) box('#383352', x, y, 42, 14)
    }
    // Mondlicht fällt durch das Gitter auf Josef.
    for (let i = 0; i < 10; i++) box(`rgb(255 243 196 / ${0.2 - i * 0.012})`, 250 - i * 12, 46 + i * 10, 56 + i * 5, 10)
    box('#1a2350', 250, 8, 56, 38)
    box('#fff3c4', 282, 14, 12, 12)
    for (const dx of [10, 26, 42]) box('#6a6480', 250 + dx, 8, 4, 38)
    g.globalAlpha = 1
  }

  function people(s: State) {
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    const wear = s.dist >= PALACE && s.seaOpen ? 'Lord' : s.mode === 'title' ? 'Coat' : 'Slave'
    if (s.seaOpen) wagon(s)
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    sprite(`joseph${wear}${frame}`, s.x, s.y)
  }

  return {
    back(s) {
      const thirst = dry(s)
      const green = lush(s)
      bands(BLUE.map((color, i) => mix(mixRGB(color, PALE[i], (1 - green) * 0.45), PALE[i], thirst)))
      if (thirst > 0.5 || s.dist < EGYPT) box('#fff0b8', 470, 12, 36, 36)
      clouds(s.dist, 0.9 - thirst * 0.9)
      const land = (sand: RGB, field: RGB) => mix(sand, field, green)
      hills(s.dist, 0.7, [land([206, 176, 128], [160, 178, 124]), land([212, 178, 118], [148, 172, 92])])
      pyramids(s)
      ground(s.dist, land([206, 164, 104], [150, 150, 74]), land([236, 204, 144], [206, 198, 104]), -10, W + 10)
      fields(s)
      sheaves(s)
      caravan(s)
      cows(s)
      hungry(s)
      // Nach der Versöhnung zieht die Familie mit.
      if (s.dist > REUNION) for (const [who, dx] of [['man', 100], ['woman', 134], ['noah', 170]] as const) {
        sprite(`${who}${!calm && Math.floor(s.frame / 6) % 2 ? 'A' : 'B'}`, s.x - dx, HORIZON - 42)
      }
      prison(s)
    },
    platform(_, { x, w, y }) {
      // Lehmziegelmauer
      box('#b98660', x + 4, y + 6, w - 8, HORIZON - y)
      for (let row = 0; y + 14 + row * 12 < HORIZON; row++) for (let dx = 8 + (row & 1) * 16; dx < w - 34; dx += 34) box('#a5754f', x + dx, y + 14 + row * 12, 30, 2)
      box('#e0b684', x, y, w, 8)
      box('#f2d2a0', x, y, w, 2)
    },
    front: people,
  }
}
