import { ALTAR, CARMEL, HOREB, JEZREEL, RACE, SENT, WIDOW } from '../chapters/elijah.ts'
import { GROUND, PART_FRAMES, STILL_FRAMES, W, stillStage, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const DUST: RGB[] = [[150, 178, 196], [196, 200, 184], [226, 208, 164], [244, 222, 166]]
const RAIN: RGB[] = [[56, 66, 92], [78, 90, 114], [104, 118, 138], [138, 150, 160]]

export function elijahScene({ g, calm, view, box, bands, stars, clouds, hills, ground, sprite }: Painter): Scene {
  const rain = (s: State) => clamp((s.dist - RACE + 700) / 900) * (1 - clamp((s.dist - JEZREEL + 200) / 900))
  /** Auf dem Berg ist es Nacht, danach wird es Morgen. */
  const night = (s: State) => clamp((s.dist - 23200) / 1700) * (1 - clamp((s.dist - HOREB - 60) / 700))
  const fire = (s: State) => s.mode === 'parting' ? clamp((s.modeFrame - 30) / 40) : s.seaOpen ? 1 : 0
  const time = (s: State) => calm ? 0 : Math.floor(s.frame / 6)

  function flames(x: number, y: number, w: number, h: number, t: number) {
    for (let i = 0; i * 8 < w; i++) {
      const tall = Math.round((h * (0.5 + hash(i + t * 13) * 0.5)) / 4) * 4
      box('#e2562f', x + i * 8, y - tall, 8, tall)
      box('#ffb347', x + i * 8, y - tall * 0.6, 8, tall * 0.6)
      box('#fff3c4', x + i * 8 + 2, y - tall * 0.25, 4, tall * 0.25)
    }
  }

  /** Der Bach Krit trocknet beim Laufen aus. */
  function brook(s: State) {
    const x = 5200 - s.dist
    if (x < 0) return
    const h = Math.ceil((1 - clamp(s.dist / 5000)) * 4) * 2
    box('#8a7050', 0, HORIZON + 2, Math.min(W, x), 10)
    box('#5aa3bd', 0, HORIZON + 7 - h / 2, Math.min(W, x), h)
    for (let i = Math.floor(s.dist / 70); i * 70 < s.dist + Math.min(W, x) - 20; i++) if (h > 2) box('#d9f1f2', i * 70 - s.dist + hash(i) * 40, HORIZON + 6, 12, 2)
  }

  function widow(s: State) {
    const x = WIDOW + 200 - s.dist
    if (x < -160 || x > W) return
    box('#e2c69e', x, HORIZON - 58, 110, 60)
    box('#b89a7a', x + 88, HORIZON - 58, 22, 60)
    box('#f4deb6', x - 4, HORIZON - 62, 118, 6)
    box('#684a48', x + 20, HORIZON - 36, 20, 38)
    sprite('noomiB', x + 48, HORIZON - 42)
    sprite('childB', x + 82, HORIZON - 28)
  }

  /** Vom Karmel aus sieht man das Meer. */
  function sea(s: State) {
    const seen = clamp((s.dist - CARMEL + 1000) / 1500) * (1 - clamp((s.dist - RACE) / 1200))
    if (!seen) return
    g.globalAlpha = seen
    box('#4a8fb4', 0, HORIZON - 34, W, 36)
    box('#7fb8cc', 0, HORIZON - 34, W, 2)
    for (let i = 0; i < 16; i++) box('#a8d4de', (((hash(i) * 700 - s.dist * 0.1) % W) + W) % W, HORIZON - 28 + (i % 5) * 5, 18, 2)
    g.globalAlpha = 1
  }

  /** Baals Altar bleibt kalt, seine Priester tanzen. */
  function baal(s: State) {
    const x = 10200 + 260 - s.dist
    if (x < -200 || x > W + 100) return
    box('#7d7063', x, HORIZON - 22, 60, 24)
    box('#a89a86', x - 4, HORIZON - 26, 68, 6)
    for (let i = 0; i < 4; i++) box('#8d5a34', x + 6 + i * 12, HORIZON - 32, 14, 6)
    for (const [i, dx] of [-76, -38, 74, 112].entries()) sprite(i & 1 ? 'rahabB' : 'rahabA', x + dx, HORIZON - 44 - (calm ? 0 : Math.abs(Math.round(Math.sin(s.frame * 0.12 + i) * 4)) * 2))
  }

  function altar(s: State) {
    const x = ALTAR + 240 - s.dist
    if (x < -260 || x > W + 60) return
    for (const [i, dx] of [116, 146, 176, 206].entries()) sprite(i & 1 ? 'womanB' : 'manB', x + dx, HORIZON - 42)
    const burning = fire(s)
    // Der Graben, am Ende leckt das Feuer auch das Wasser auf (1Kön 18,38).
    box('#5a4038', x - 14, HORIZON, 116, 8)
    if (burning < 1) box('#5aa3bd', x - 10, HORIZON + 2, 108, 4)
    for (let i = 0; i < 12; i++) {
      const row = Math.floor(i / 4)
      box(i % 3 ? '#a89a86' : '#8f8373', x + 2 + (i % 4) * 21 + (row & 1) * 4, HORIZON - 12 - row * 12, 19, 11)
      box('#c9bca6', x + 2 + (i % 4) * 21 + (row & 1) * 4, HORIZON - 12 - row * 12, 19, 2)
    }
    if (burning < 1) for (let i = 0; i < 5; i++) box('#8d5a34', x + 6 + i * 15, HORIZON - 44, 18, 6)
    if (!burning) return
    if (s.mode === 'parting') {
      // Feuer fällt vom Himmel
      const length = (HORIZON - 40 - view.top) * burning
      g.globalAlpha = 1 - clamp((s.modeFrame - PART_FRAMES + 50) / 50)
      box('#e2562f', x + 24, view.top, 40, length)
      box('#ffb347', x + 32, view.top, 24, length)
      box('#fff3c4', x + 40, view.top, 8, length)
      g.globalAlpha = 1
      if (burning < 1) return
    }
    flames(x + 4, HORIZON - 36, 84, 56, time(s))
  }

  /** Der Berg Horeb, unten die Höhle. */
  function mountain(s: State) {
    const x = HOREB + 20 - s.dist
    if (x > W + 260 || x < -420) return
    for (let y = -60; y < HORIZON; y += 4) {
      const half = 90 + (y + 60) * 0.9 + Math.floor(hash(y + 90) * 5) * 4
      box('#6b5264', x + 150 - half, y, half * 2, 4)
      box('#544054', x + 150 + half * 0.3, y, half * 0.7, 4)
    }
    for (const [dx, y, w] of [[84, 66, 140], [92, 54, 120], [108, 44, 84]]) box('#241a30', x + dx, y, w, HORIZON + 2 - y)
  }

  function rainfall(s: State) {
    const strength = rain(s)
    if (!strength) return
    g.globalAlpha = 0.5
    const t = calm ? 0 : s.frame
    for (let i = 0; i < 70 * strength; i++) {
      const y = view.top + ((hash(i) * 900 + t * 9) % (GROUND - view.top))
      box('#b4d2e4', (((hash(i + 80) * W - t * 3) % W) + W) % W, y, 2, 10)
    }
    g.globalAlpha = 1
  }

  /** Sturm, Erdbeben, Feuer und zuletzt die Stille. */
  function quiet(s: State) {
    if (s.mode !== 'still') return
    const stage = stillStage(s)
    const t = calm ? 0 : s.frame
    const part = (s.modeFrame % STILL_FRAMES) / STILL_FRAMES
    if (stage === 1) for (let i = 0; i < 46; i++) {
      const x = (((hash(i) * 800 - t * (10 + hash(i + 9) * 8)) % 760) + 760) % 760 - 80
      const y = hash(i + 40) * (HORIZON + 10)
      if (i % 6) box('#cdbfd0', x, y, 30 + hash(i) * 40, 2)
      else box('#8f7a86', x, y, 10, 8)
    }
    if (stage === 2) for (let i = 0; i < 12; i++) {
      const y = hash(i) * 40 + ((t * 5 + hash(i + 5) * 120) % 120) - 40
      if (y < HORIZON) box('#8f7a86', hash(i + 20) * W, y, 8 + (i % 3) * 4, 8)
    }
    if (stage === 3) flames(330, HORIZON + 2, 280, 110 * Math.min(1, part * 5, (1 - part) * 5), time(s))
    if (stage === 4) {
      // Nur ein sanfter Schein
      for (let i = 0; i < 4; i++) {
        g.globalAlpha = 0.12 * clamp(part * 3)
        box('#fff3c4', 300 + i * 40, view.top, W - 300 - i * 80, HORIZON - view.top)
      }
      g.globalAlpha = clamp(part * 3)
      for (let i = 0; i < 9; i++) box('#fff3c4', 250 + ((hash(i) * 330 + t * 0.4) % 330), 34 + hash(i + 30) * 70, 4, 2)
      g.globalAlpha = 1
    }
  }

  function people(s: State) {
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    if (s.chased) sprite(running && Math.floor(s.frame / 5) % 2 ? 'chariotA' : 'chariotB', 8 - s.lead, GROUND - 44)
    if (!s.hurt || Math.floor(s.hurt / 5) % 2 === 0) sprite(`elijah${frame}`, s.x, s.y)
    if (s.mode === 'title') for (let i = 0; i < s.taps; i++) {
      const bob = calm ? 0 : Math.round(Math.sin(s.frame * 0.08 + i * 2)) * 2
      sprite(!calm && Math.floor(s.frame / 12 + i) % 2 ? 'ravenA' : 'ravenB', s.x + 44 + i * 54, 62 - (i % 2) * 22 + bob)
      box('#e0a860', s.x + 40 + i * 54, 74 - (i % 2) * 22 + bob, 10, 6)
    }
    rainfall(s)
    quiet(s)
  }

  return {
    back(s) {
      const wet = rain(s)
      const dark = night(s)
      const late = clamp((s.dist - HOREB - 60) / 700)
      const dry = 1 - clamp((s.dist - RACE + 400) / 900)
      bands(DUST.map((color, i) => mix(mixRGB(mixRGB(mixRGB(BLUE[i], color, Math.max(dry, 0.5)), RAIN[i], wet), DAWN[i], late), NIGHT[i], dark)))
      if (dark > 0.5) stars(s.frame)
      clouds(s.dist, 0.15 + wet * 0.5 + late * 0.4)
      // Beim Erdbeben wackelt alles vor dem Himmel.
      if (s.mode === 'still' && stillStage(s) === 2 && !calm) g.translate((Math.floor(s.frame / 3) % 2) * 4 - 2, 0)
      const land = (color: RGB) => mix(mixRGB(color, [84, 96, 92], wet * 0.5), [52, 40, 72], dark * 0.6)
      hills(s.dist, 1, [land([206, 184, 140]), land([190, 160, 108])])
      sea(s)
      mountain(s)
      ground(s.dist, land([196, 160, 104]), land([230, 202, 146]), -10, W + 10)
      brook(s)
      widow(s)
      baal(s)
      altar(s)
      if (s.dist > SENT - 700) for (let i = 0; i < 7; i++) {
        const x = SENT + 60 + i * 62 - s.dist
        sprite(i & 1 ? 'womanB' : 'manB', x, HORIZON - 42)
      }
    },
    platform(_, { x, w, y }) {
      box('#a87a58', x + 4, y + 6, w - 8, HORIZON - y)
      for (let dx = 12; dx < w - 20; dx += 34) box('#8c6248', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      box('#d4a878', x, y, w, 8)
    },
    front: people,
  }
}
