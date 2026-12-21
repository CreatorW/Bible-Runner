import { DAY, HUMANS } from '../chapters/creation.ts'
import { GROUND, H, W, follower, type State } from '../game.ts'
import { HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const DARK: RGB[] = [[10, 8, 24], [12, 10, 28], [16, 13, 34], [20, 17, 42]]
const PALE: RGB[] = [[150, 146, 162], [182, 176, 184], [212, 204, 200], [238, 230, 210]]
const BLUE: RGB[] = [[82, 158, 214], [122, 188, 228], [168, 212, 234], [212, 232, 232]]

/** Bildschirm-x bei Strecke 0. */
const SHORE = DAY * 2 + 450
const LAKE = [DAY * 4 + 500, DAY * 5 - 100]
const ANIMALS = ['lamb', 'elephant', 'lion', 'lamb', 'lion', 'elephant', 'lamb'] as const

export function creationScene({ g, calm, box, bands, stars, moon, ground, sprite }: Painter): Scene {
  /** 0 bis 1: Wie weit ist das Werk dieses Tages schon zu sehen? */
  const shown = (s: State, day: number) => clamp((s.dist - (day - 1) * DAY - 120) / 480)
  /** Eine Nacht an Tag 4, damit Mond und Sterne zu sehen sind. */
  const night = (s: State) => clamp((s.dist - 10900) / 300) - clamp((s.dist - 11750) / 300)

  function sky(s: State) {
    const dark = night(s)
    bands(DARK.map((color, i) => mix(mixRGB(mixRGB(color, PALE[i], shown(s, 1)), BLUE[i], shown(s, 2)), NIGHT[i], dark)))
    if (dark > 0.5) {
      stars(s.frame)
      moon(14)
    }
    const up = shown(s, 4)
    if (up > 0 && dark < 1) {
      const y = 14 + (1 - up + dark) * 120
      box('#ffe9a0', 470, y - 4, 24, 40)
      box('#ffe9a0', 462, y + 4, 40, 24)
      box('#ffd257', 466, y, 32, 32)
    }
    const clouds = shown(s, 2)
    g.globalAlpha = clouds * (1 - dark * 0.7)
    for (let i = 0; i < 5; i++) {
      const x = ((hash(i + 2) * 900 + i * 180 - s.dist * 0.12) % 800 + 800) % 800 - 100
      const y = 14 + hash(i + 20) * 40
      box('#ffffff', x, y + 8, 64, 10)
      box('#ffffff', x + 12, y, 34, 10)
      box('#dbe9f0', x + 4, y + 16, 56, 4)
    }
    g.globalAlpha = 1
  }

  function hills(s: State) {
    const up = shown(s, 3)
    if (!up) return
    for (const [speed, height, color, dark] of [[0.15, 44, [126, 168, 140], [52, 52, 92]], [0.3, 26, [104, 156, 92], [46, 62, 78]]] as [number, number, RGB, RGB][]) {
      const first = Math.floor((s.dist * speed) / 12)
      for (let i = first; i <= first + W / 12 + 1; i++) {
        const top = (height + height * 0.4 * Math.sin(i * 0.23 + height) + height * 0.25 * Math.sin(i * 0.61)) * up
        box(mix(color, dark, night(s)), i * 12 - s.dist * speed, HORIZON - Math.round(top / 2) * 2, 12, 60)
      }
    }
  }

  function water(s: State, x0: number, x1: number) {
    const deep = mix(mixRGB([14, 14, 40], [96, 112, 136], shown(s, 1)), [46, 122, 176], shown(s, 2))
    const foam = mix([44, 44, 84], [226, 242, 244], shown(s, 1))
    const first = Math.floor(s.dist / 16)
    for (let i = first; i <= first + W / 16 + 1; i++) {
      const left = Math.max(x0, i * 16 - s.dist)
      const w = Math.min(x1, (i + 1) * 16 - s.dist) - left
      if (w <= 0) continue
      const y = HORIZON + Math.round(Math.sin(i * 0.7 + (calm ? 0 : s.frame * 0.05)) * 1.5) * 2
      box(deep, left, Math.min(y, HORIZON), w, H - Math.min(y, HORIZON))
      box(foam, left, y, w, 2)
      if (hash(i) > 0.5) box(foam, left, y + 8 + Math.floor(hash(i + 9) * 6) * 2, Math.min(w, 8), 2)
    }
  }

  function plants(s: State) {
    for (let i = Math.floor((s.dist - 60) / 74); i * 74 < s.dist + W; i++) {
      const at = i * 74 + hash(i) * 30
      const x = at - s.dist
      if (at < SHORE + 20 || (at > LAKE[0] - 50 && at < LAKE[1] + 20)) continue
      // Pflanzen wachsen, während sie ins Bild kommen.
      const grow = clamp((W + 20 - x) / 140)
      if (hash(i + 50) > 0.45) tree(x, grow, i)
      else {
        const color = ['#f2708a', '#ffd257', '#ffffff', '#b98ae0'][i & 3]
        for (const [dx, h] of [[0, 10], [10, 14], [20, 8]]) {
          box('#4d8a45', x + dx, HORIZON + 4 - h * grow, 2, h * grow)
          box(color, x + dx - 2, HORIZON - h * grow, 6, 6)
        }
      }
    }
  }

  function tree(x: number, grow: number, i: number) {
    const h = (34 + hash(i + 4) * 18) * grow
    const top = HORIZON + 2 - h
    const w = 36 * grow
    box('#7d5236', x + 14, top, 8, h)
    box('#4f9148', x + 18 - w / 2, top - 14 * grow, w, 24 * grow)
    box('#5fa653', x + 18 - w / 3, top - 22 * grow, w / 1.5, 24 * grow)
    if (grow === 1) for (const [dx, dy] of [[6, -8], [18, -14], [26, -2], [14, 2]]) box(i & 1 ? '#f0603f' : '#ffb347', x + dx, top + dy, 4, 4)
  }

  function animals(s: State) {
    if (s.dist > DAY * 4) for (let i = 0; i < 5; i++) {
      const x = W + 40 - ((s.dist - DAY * 4) * (0.35 + hash(i) * 0.2) + i * 150 + (calm ? 0 : s.frame * 0.5)) % (W + 120)
      sprite(Math.floor(s.frame / 12 + i) % 2 ? 'birdA' : 'birdB', x, 8 + hash(i + 3) * 34)
    }
    for (let i = 0; i < 16; i++) {
      const x = LAKE[0] + 60 + i * 150 - s.dist
      const jump = Math.sin((calm ? 0.8 : s.frame * 0.035) + i * 2.1)
      if (x > -50 && x < W && jump > 0) sprite('smallFish', x, HORIZON + 2 - jump * 34)
    }
    for (let i = 0; i < 26; i++) {
      const animal = ANIMALS[i % ANIMALS.length]
      const x = DAY * 5 + 350 + i * 210 - s.dist
      const hop = calm ? 0 : Math.max(0, Math.sin(s.frame * 0.12 + i * 2)) * 4
      sprite(animal, x, HORIZON + 4 - (animal === 'elephant' ? 32 : 24) - hop)
    }
  }

  /** Adam und Eva stehen hinter Büschen im Garten. */
  function humans(s: State) {
    const x = Math.max(HUMANS + 300 - s.dist, s.dist > HUMANS + 1200 ? 20600 + 180 - s.dist : -200)
    if (x < -120 || x > W) return
    sprite('adam', x, 84)
    sprite('eve', x + 40, 86)
    box('#3f7d3c', x - 12, 108, 88, 32)
    box('#4f9148', x - 6, 102, 34, 12)
    box('#4f9148', x + 34, 104, 34, 10)
    for (let i = 0; i < 7; i++) box(i & 1 ? '#f2708a' : '#ffd257', x - 6 + i * 11, 112 + (i % 3) * 8, 4, 4)
  }

  function spark(s: State) {
    const glow = 0.3 + s.taps * 0.7 / 3
    const y = (s.ducking ? GROUND - 24 : s.y + 20) + (calm || s.jumping ? 0 : Math.round(Math.sin(s.frame * 0.12)) * 2)
    if (s.mode === 'run') [16, 30, 42].forEach((behind, i) => {
      const past = follower(s, behind)
      box(i ? '#f2a24a' : '#ffd257', s.x + 14 - behind, (past.ducking ? GROUND - 24 : past.y + 20) + 9, 8 - i * 2, 8 - i * 2)
    })
    g.globalAlpha = glow * 0.22
    box('#fff0b0', s.x - 14, y - 14, 52, 52)
    box('#fff0b0', s.x - 6, y - 22, 36, 68)
    box('#fff0b0', s.x - 22, y - 6, 68, 36)
    g.globalAlpha = glow
    sprite('spark', s.x, y)
    g.globalAlpha = 1
  }

  return {
    back(s) {
      sky(s)
      hills(s)
      const shore = SHORE - s.dist
      const dark = night(s)
      if (shore > 0) water(s, -10, shore)
      ground(s.dist, mix([104, 158, 78], [48, 72, 74], dark), mix([150, 198, 104], [84, 112, 102], dark), Math.max(shore, -10), W + 10)
      const [from, to] = LAKE.map(at => at - s.dist)
      if (from < W && to > 0) water(s, Math.max(from, -10), Math.min(to, W + 10))
      plants(s)
      animals(s)
      humans(s)
      g.globalAlpha = dark * 0.35
      box('#181436', 0, 0, W, H)
      g.globalAlpha = 1
    },
    front: spark,
  }
}
