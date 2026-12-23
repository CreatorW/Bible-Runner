import { EVENING, RIDE, ROOM, SUPPER, TEMPLE } from '../chapters/jerusalem.ts'
import { FORK_Y, HERO_X, W, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'
import { guide } from './guide.ts'

const CROWD = ['womanB', 'manB', 'esauB', 'noomiB', 'childB'] as const
const TABLE = ['masonB', 'esauB', 'manB', 'josefB', 'builderB'] as const

export function jerusalemScene({ g, calm, view, box, bands, stars, moon, clouds, hills, city, tree, ground, sprite }: Painter): Scene {
  const night = (s: State) => clamp((s.dist - EVENING + 1500) / 4500)

  /** Jesus auf dem Esel */
  function rider(s: State, x: number) {
    const step = calm || s.mode === 'title' ? 0 : Math.floor(s.frame / 12) % 2 * 2
    sprite('jesusB', x + 12, HORIZON - 58 + step)
    sprite('donkey', x, HORIZON - 34 + step)
  }

  function cloaks(s: State) {
    const lay = (x: number, i: number) => {
      const color = ['#b8425f', '#35568f', '#d9a441', '#6d8b3c'][i % 4]
      box(color, x, HORIZON + 8, 38, 6)
      box('#efe9dc', x + 4, HORIZON + 10, 30, 2)
    }
    if (s.dist < 700) for (let i = 0; i < s.taps; i++) lay(215 + i * 60 - s.dist, i)
    const x = RIDE + 330 - s.dist
    if (x > -200 && x < W + 100) for (let i = 0; i < 4; i++) lay(x - 40 + i * 46, i)
  }

  function crowd(s: State) {
    for (let i = Math.floor((s.dist - 60) / 74); i * 74 < s.dist + W; i++) {
      const at = i * 74 + hash(i) * 34
      // Platz für den Esel
      if (at < 330 || (at > RIDE + 270 && at < RIDE + 440) || at > TEMPLE - 100) continue
      const who = CROWD[(i * 2 + (i % 7 > 3 ? 1 : 0)) % 5]
      const child = who === 'childB'
      const wave = calm ? 0 : Math.round(Math.sin(s.frame * 0.12 + i) * 2) * 2
      const y = HORIZON - (child ? 26 : 40)
      sprite('palmBranch', at - s.dist + (child ? 8 : 16), y - 18 + wave)
      sprite(who, at - s.dist, y)
    }
  }

  /** Der Tempelhof: helle Säulenhalle, dahinter das Haus Gottes */
  function court(s: State) {
    const x0 = Math.max(0, (TEMPLE + 380 - s.dist) * 0.7)
    const x1 = Math.min(W, (EVENING + 550 - s.dist) * 0.7)
    if (x0 >= W || x1 <= 0) return
    const late = night(s)
    const stone = (color: RGB) => mix(color, [120, 92, 120], late * 0.8)
    const house = 420 - (s.dist - 12500) * 0.06
    if (x0 < 60 && x1 > W - 60) {
      box(stone([240, 228, 206]), house - 60, HORIZON - 116, 120, 118)
      box(stone([233, 180, 76]), house - 60, HORIZON - 120, 120, 6)
      box(stone([90, 66, 70]), house - 14, HORIZON - 98, 28, 32)
      box(stone([233, 180, 76]), house - 18, HORIZON - 102, 36, 4)
    }
    box(stone([222, 202, 168]), x0, HORIZON - 66, x1 - x0, 12)
    box(stone([246, 234, 208]), x0, HORIZON - 70, x1 - x0, 4)
    box(stone([188, 164, 134]), x0, HORIZON - 18, x1 - x0, 20)
    const scroll = s.dist * 0.7
    for (let i = Math.floor(scroll / 64); i * 64 < scroll + W; i++) {
      const x = i * 64 - scroll
      if (x < x0 || x > x1 - 14) continue
      box(stone([232, 216, 186]), x, HORIZON - 54, 12, 56)
      box(stone([200, 178, 146]), x + 9, HORIZON - 54, 3, 56)
      box(stone([246, 234, 208]), x - 3, HORIZON - 56, 18, 5)
    }
  }

  function teaching(s: State) {
    const x = 13500 + 330 - s.dist
    if (x < -160 || x > W + 40) return
    sprite('jesusB', x, HORIZON - 46)
    for (let i = 0; i < 4; i++) sprite(CROWD[i + 1], x + 44 + i * 26, HORIZON - 26)
  }

  function lights(s: State) {
    for (let i = Math.floor(s.dist * 0.5 / 76); i * 76 < s.dist * 0.5 + W; i++) for (const row of [1, 0]) {
      const at = i * 76 + row * 38
      if (at < (EVENING + 500) * 0.5 || hash(i * 3 + row) < 0.4) continue
      const h = 26 + row * 34 + Math.floor(hash(i + row * 30) * 4) * 6
      box('#ffcf7a', at - s.dist * 0.5 + 14, HORIZON - 6 - h, 10, 12)
    }
  }

  function room(s: State) {
    const x0 = HERO_X + ROOM - s.dist
    if (x0 > W) return
    const from = Math.max(0, x0)
    box('#5a3f4c', from, view.top, W - from, HORIZON - view.top)
    for (let y = view.top + 10; y < HORIZON; y += 18) for (let i = Math.floor(s.dist / 90); i * 90 < s.dist + W; i++) {
      const x = i * 90 + hash(i + y) * 50 - s.dist
      if (x > from) box('#66495a', x, y, 26, 2)
    }
    box('#3f2823', from, view.top, W - from, 8)
    for (let i = 0; i < 8; i++) {
      const x = x0 + 60 + i * 210
      if (x > W || x < -60) continue
      // Fenster hoch über den Dächern
      box('#8d5a34', x, 20, 48, 40)
      box('#211a4a', x + 4, 24, 40, 32)
      box('#efe9dc', x + 12, 30, 2, 2)
      box('#efe9dc', x + 32, 34, 2, 2)
      box('#4a4270', x + 4, 48, 18, 8)
      box('#4a4270', x + 26, 44, 18, 12)
      box('#8d5a34', x + 22, 24, 4, 32)
      g.globalAlpha = 0.13
      for (const r of [44, 28]) box('#ffd98a', x + 118 - r, 44 - r, r * 2, r * 2)
      g.globalAlpha = 1
      sprite('lamp', x + 106, 34)
    }
    box('#8d5a34', x0 - 8, view.top, 12, HORIZON - view.top)
    box('#a07048', from, HORIZON, W - from, view.bottom - HORIZON)
    for (let y = HORIZON + 10; y < view.bottom; y += 14) box('#8a5d3c', from, y, W - from, 2)
  }

  /** Jesus in der Mitte, elf Jünger am Tisch, Johannes kommt als zwölfter dazu. */
  function supper(s: State) {
    const x = SUPPER + 50 - s.dist
    if (x > W) return
    g.globalAlpha = 0.12
    for (const r of [90, 66, 42]) box('#ffd98a', x + 180 - r, HORIZON - 40 - r, r * 2, r * 2)
    g.globalAlpha = 1
    for (let i = 0; i < 12; i++) {
      if (i === 6) continue
      const px = x + 8 + i * 28 + (i < 6 ? -10 : 14)
      if (i < 6) sprite(TABLE[i % 5], px, HORIZON - 48)
      else {
        g.save()
        g.translate(Math.round(px) + 34, 0)
        g.scale(-1, 1)
        sprite(TABLE[(i + 1) % 5], 0, HORIZON - 48)
        g.restore()
      }
    }
    sprite('jesusB', x + 176, HORIZON - 56)
    box('#efe9dc', x - 12, HORIZON - 20, 396, 8)
    box('#cfc2ac', x - 12, HORIZON - 12, 396, 6)
    for (const dx of [14, 344]) box('#6d4430', x + dx, HORIZON - 6, 12, 16)
    for (let i = 0; i < 8; i++) box('#c98d4e', x + 24 + i * 42, HORIZON - 24, 14, 5)
    sprite('bread', x + 154, HORIZON - 31)
    sprite('wineCup', x + 210, HORIZON - 36)
  }

  return {
    pit: '#2a1a2e',
    back(s) {
      const late = night(s)
      bands(BLUE.map((color, i) => late < 0.5 ? mix(color, DAWN[i], late * 2) : mix(DAWN[i], NIGHT[i], late * 2 - 1)))
      if (late > 0.7) {
        stars(s.frame)
        moon(-6)
      }
      clouds(s.dist, 0.85 - late * 0.6)
      hills(s.dist, 1, [mix([176, 186, 150], [58, 54, 100], late), mix([142, 162, 108], [46, 48, 84], late)])
      if (s.dist < TEMPLE + 700) city(s.dist * 0.3, 5200 * 0.3 + 330, 0)
      for (let i = Math.floor((s.dist - 60) / 260); i * 260 < s.dist + W; i++) {
        const at = i * 260 + hash(i) * 120
        if (at < 5200 && at > 400) tree(at - s.dist, 0.8, i)
      }
      court(s)
      if (s.dist > EVENING - 700) {
        city(s.dist * 0.5, (EVENING + 500) * 0.5, clamp(late * 2))
        g.globalAlpha = late * 0.65
        box('#1c1546', 0, HORIZON - 100, W, 102)
        g.globalAlpha = 1
        lights(s)
      }
      const paved = clamp((s.dist - TEMPLE + 200) / 500)
      const soil = (day: RGB, stone: RGB, dark: RGB) => mix(mixRGB(day, stone, paved), dark, late)
      ground(s.dist, soil([200, 176, 124], [206, 188, 158], [84, 72, 104]), soil([228, 208, 156], [236, 222, 194], [128, 112, 146]), -10, W + 10)
      crowd(s)
      cloaks(s)
      if (s.mode === 'title') rider(s, 40)
      const ride = RIDE + 330 - s.dist
      if (ride > -80 && ride < W) rider(s, ride)
      teaching(s)
      room(s)
      supper(s)
    },
    platform(_, { x, w, y }) {
      if (y === FORK_Y) for (let dx = 16; dx < w; dx += 100) box('#5a4560', x + dx, y + 4, 10, HORIZON - y - 2)
      else {
        box('#7a6480', x + 4, y + 6, w - 8, HORIZON - y)
        for (let dx = 12; dx < w - 20; dx += 34) box('#66526e', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      }
      box('#b7a0b0', x, y, w, 5)
    },
    front(s) {
      const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
      const frame = running && Math.floor(s.frame / (s.speed < 5 ? 9 : 5)) % 2 ? 'A' : 'B'
      guide(s, (x, y, pose) => {
        sprite(`man${pose}`, x, y)
        sprite('waterJar', x + 8, y - 20)
      })
      if (!s.hurt || Math.floor(s.hurt / 5) % 2 === 0) sprite(`john${frame}`, s.x, s.y)
    },
  }
}
