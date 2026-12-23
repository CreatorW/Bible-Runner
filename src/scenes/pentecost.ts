import { BAPTISM, CITY, SERMON, WIND } from '../chapters/pentecost.ts'
import { HERO_X, W, type State } from '../game.ts'
import { BLUE, HORIZON, clamp, hash, mix, type Painter, type RGB, type Scene } from '../paint.ts'
import { SIGNS } from './babel.ts'

/** Die Schrift des Spiels, in index.html geladen */
const FONT = '20px Pixel'
const GOLD: RGB[] = [[120, 96, 140], [196, 128, 120], [240, 176, 112], [255, 222, 150]]
const FRIENDS = ['johnB', 'andreasB', 'noomiB', 'esauB', 'josefB', 'womanB'] as const
/** Menschen aus vielen Ländern */
const NATIONS = ['romanB', 'manB', 'womanB', 'danielB', 'builderB', 'noomiB', 'simonB', 'nehemiahB'] as const

export function pentecostScene({ g, calm, view, box, bands, clouds, hills, city, tree, ground, sprite }: Painter): Scene {
  const filled = (s: State) => s.seaOpen || s.dist > WIND
  /** Der Augenblick, in dem der Geist kommt */
  const glory = (s: State) => s.mode === 'parting' ? Math.sin(clamp(s.modeFrame / 190) * Math.PI) : 0

  function flame(s: State, x: number, y: number, seed: number) {
    const t = calm ? 0 : Math.floor(s.frame / 7 + seed * 3)
    const lean = (t % 3) - 1
    box('#e2562f', x - 5, y - 8, 10, 8)
    box('#e2562f', x - 3 + lean, y - 14, 6, 8)
    box('#ffb347', x - 3, y - 7, 6, 7)
    box('#ffb347', x - 1 + lean, y - 11, 2, 5)
    box('#fff3c4', x - 1, y - 4, 2, 4)
  }

  /** Beim Kommen des Geistes schweben die Flammen von oben herab. */
  function flameOver(s: State, x: number, head: number, seed: number) {
    if (s.mode === 'parting') {
      const down = clamp((s.modeFrame - 30 - seed * 5) / 60)
      if (down) flame(s, x, view.top + (head - view.top) * down, seed)
    } else if (filled(s)) flame(s, x, head, seed)
  }

  function friends(s: State) {
    // Beim Rufen kommt mit jedem Tippen jemand dazu.
    if (s.dist < 700) for (let i = 0; i < s.taps * 2; i++) sprite(FRIENDS[i], s.x - 48 - i * 20 - s.dist * 0.4, HORIZON - 42 + (i & 1) * 4)
    const x = WIND + 300 - s.dist
    if (x > W || x < -330) return
    // Das Haus, in dem sie beten
    box('#c9a67c', x - 40, HORIZON - 86, 330, 88)
    box('#e8cba0', x - 48, HORIZON - 92, 346, 8)
    box('#a9845f', x - 40, HORIZON - 10, 330, 12)
    for (const dx of [-14, 96, 206]) {
      box('#6d4a3c', x + dx, HORIZON - 74, 44, 24)
      box('#ffe2a0', x + dx + 4, HORIZON - 70, 36, 18)
    }
    for (let i = 0; i < 7; i++) {
      const px = x + i * 34
      sprite(FRIENDS[i % 6], px, HORIZON - 42)
      flameOver(s, px + 22, HORIZON - 44, i + 1)
    }
  }

  function crowd(s: State) {
    for (let i = Math.floor((s.dist - 60) / 96); i * 96 < s.dist + W; i++) {
      const at = i * 96 + hash(i) * 40
      if (at < WIND + 850 || at > BAPTISM - 60 || s.chapter.words!.some(w => Math.abs(w.at + HERO_X - at) < 46)) continue
      const hop = calm || at < SERMON ? 0 : Math.max(0, Math.round(Math.sin(s.frame * 0.1 + i) * 2)) * 2
      const who = NATIONS[(i * 3 + (i % 5 > 2 ? 1 : 0)) % 8]
      g.globalAlpha = 0.8
      if (i % 4 === 3) sprite(i % 8 === 3 ? 'childA' : 'childB', at - s.dist, HORIZON - 26 - hop)
      else sprite(who, at - s.dist, HORIZON - 40 - hop)
      g.globalAlpha = 1
    }
  }

  /** Text in der Schrift des Spiels. Liefert die Breite. */
  function write(text: string, x: number, y: number, color: string) {
    g.font = FONT
    g.fillStyle = color
    g.fillText(text, Math.round(x), Math.round(y))
    return g.measureText(text).width
  }

  function sign(x: number, y: number, seed: number, color: string) {
    SIGNS[1 + seed % (SIGNS.length - 1)].forEach((row, dy) => [...row].forEach((dot, dx) => {
      if (dot === '#') box(color, x + dx * 2, y + dy * 2, 2, 2)
    }))
  }

  /** Wer hineinspringt, macht die fremden Zeichen lesbar. */
  function bubbles(s: State) {
    s.chapter.words!.forEach(({ at, text }, i) => {
      const x = HERO_X + at - s.dist
      if (x < -90 || x > W + 60) return
      const { got } = s.sparks[i]
      const hop = got && !calm ? Math.abs(Math.round(Math.sin(s.frame * 0.14) * 3)) * 2 : 0
      sprite(NATIONS[i], x - 14, HORIZON - 42 - hop)
      const w = 76
      const y = 34 + (calm || got ? 0 : Math.round(Math.sin(s.frame * 0.07) * 2) * 2)
      const left = x + 4 - w / 2
      if (!got) {
        g.globalAlpha = 0.3
        box('#ffe08a', left - 6, y - 4, w + 12, 36)
        g.globalAlpha = 1
      }
      const paper = got ? '#fff3d0' : '#c9bfe0'
      box(paper, left, y + 2, w, 24)
      box(paper, left + 2, y, w - 4, 28)
      box(paper, x - 2, y + 28, 8, 4)
      box(paper, x, y + 32, 4, 4)
      if (got) {
        g.textAlign = 'center'
        write(text, x + 4, y + 20, '#2a1a2e')
        g.textAlign = 'left'
      } else for (let k = 0; k < 4; k++) sign(left + 9 + k * 16, y + 10, i * 3 + k, '#4a3a86')
    })
  }

  /** Oben wächst aus den gefundenen Worten der ganze Satz. */
  function sentence(s: State) {
    if (!filled(s) || s.mode === 'parting' || s.mode === 'quiz' || s.mode === 'deed' || s.camera > 8) return
    const words = s.chapter.words!
    g.font = FONT
    const widths = words.map(({ text }) => g.measureText(text).width + 8)
    const width = widths.reduce((a, b) => a + b, 0)
    let x = Math.round((W - width) / 2)
    box('#181436', x - 12, 2, width + 16, 28)
    box('#4a3a86', x - 12, 28, width + 16, 2)
    words.forEach(({ text }, i) => {
      if (s.sparks[i].got) {
        write(text, x, 22, '#ffe08a')
      } else for (let k = 0; k < Math.floor(widths[i] / 14); k++) sign(x + k * 14, 13, i * 3 + k, '#8f77b8')
      x += widths[i]
    })
  }

  function pool(s: State) {
    const x = BAPTISM + 40 - s.dist
    if (x > W) return
    box('#c9a67c', x - 10, HORIZON - 18, 380, 20)
    box('#e8cba0', x - 14, HORIZON - 22, 388, 6)
    for (let i = 0; i < 8; i++) sprite(i === 3 ? 'johnB' : NATIONS[i], x + 8 + i * 44, HORIZON - 52)
    box('#4f9cc4', x, HORIZON - 26, 360, 22)
    const t = calm ? 0 : s.frame * 0.4
    for (let i = 0; i < 12; i++) box('#bfe6f0', x + ((hash(i) * 340 + t) % 340), HORIZON - 24 + (i % 4) * 5, 16, 2)
  }

  /** Der Wind zieht als helle Striche durchs Bild. */
  function wind(s: State) {
    const power = s.mode === 'parting' ? glory(s) : s.trick === 1 ? 0.7 : 0
    if (!power) return
    g.globalAlpha = power * 0.55
    const t = calm ? 0 : s.frame
    for (let i = 0; i < 34; i++) {
      const x = (((hash(i) * 900 - t * (9 + hash(i + 9) * 8)) % 800) + 800) % 800 - 100
      box('#fff8e0', x, view.top + hash(i + 50) * (HORIZON + 20 - view.top), 50 + (i % 4) * 16, 2)
    }
    g.globalAlpha = 1
  }

  return {
    pit: '#2c6f9c',
    back(s) {
      const light = glory(s)
      bands(BLUE.map((color, i) => mix(color, GOLD[i], light)))
      clouds(s.dist, 0.9)
      hills(s.dist, 1, ['#a4bc98', '#7aa46a'])
      const paved = clamp((s.dist - CITY) / 900)
      for (let i = Math.floor((s.dist - 60) / 230); i * 230 < s.dist + W; i++) {
        const at = i * 230 + hash(i) * 110
        if (at > 330 && at < CITY + 300) tree(at - s.dist, 0.85, i)
      }
      city(s.dist * 0.5, CITY * 0.5 + 200, 0)
      ground(s.dist, mix([150, 176, 104], [212, 194, 162], paved), mix([186, 206, 136], [240, 228, 200], paved), -10, W + 10)
      crowd(s)
      friends(s)
      pool(s)
      bubbles(s)
      sentence(s)
    },
    platform(_, { x, w, y }) {
      box('#c2a07c', x + 4, y + 6, w - 8, HORIZON - y)
      for (let dx = 12; dx < w - 20; dx += 34) box('#a98764', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      box('#ecd6b0', x, y, w, 6)
    },
    front(s) {
      const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
      const pose = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
      if (!s.hurt || Math.floor(s.hurt / 5) % 2 === 0) sprite(`mason${pose}`, s.x, s.y)
      flameOver(s, s.x + 22, s.y - 2, 0)
      wind(s)
    },
  }
}
