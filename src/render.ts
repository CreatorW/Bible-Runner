import { DESERT, DOOR_PARTS, END, FIND_Y, GROUND, H, HERO_X, PART_FRAMES, SEA, SHORE_X, STUCK, W, follower, type State } from './game.ts'
import { FINDS, INTRO, TREASURE } from './story.ts'
import { loadSprites, type Name } from './sprites.ts'

const HORIZON = 124
const FAR_SHORE_X = 250
const clamp = (v: number) => Math.max(0, Math.min(1, v))
const hash = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453
  return v - Math.floor(v)
}

type RGB = [number, number, number]
const mix = (a: RGB, b: RGB, t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`
const NIGHT: RGB[] = [[24, 20, 54], [38, 30, 78], [62, 44, 100], [98, 62, 116]]
const DAWN: RGB[] = [[74, 92, 160], [170, 116, 160], [240, 142, 122], [252, 200, 122]]

export function createRenderer(canvas: HTMLCanvasElement, calm: boolean) {
  const g = canvas.getContext('2d')!
  const sprites = loadSprites()
  const box = (color: string, x: number, y: number, w: number, h: number) => {
    g.fillStyle = color
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }
  const sprite = (name: Name, x: number, y: number) => g.drawImage(sprites[name], Math.round(x), Math.round(y))

  function sky(s: State, dawn: number) {
    const heights = [0, 34, 66, 94, HORIZON]
    NIGHT.forEach((night, i) => box(mix(night, DAWN[i], dawn), 0, heights[i], W, heights[i + 1] - heights[i]))
    if (dawn < 0.7) {
      for (let i = 0; i < 46; i++) {
        const blink = !calm && hash(i + Math.floor(s.frame / 40)) > 0.93
        if (!blink) box(i % 5 ? '#b9a9d8' : '#fff3d0', hash(i) * W, 6 + hash(i + 99) * 80, 2, 2)
      }
      // Vollmond: Passah liegt in der Mitte des Monats.
      box('#fff3d0', 446, 14, 16, 24)
      box('#fff3d0', 442, 18, 24, 16)
      box('#e3cfa4', 448, 20, 4, 4)
      box('#e3cfa4', 456, 28, 4, 2)
    } else {
      box('#fff0b8', 500, 98, 36, 26)
      box('#fff0b8', 506, 92, 24, 6)
    }
  }

  function land(s: State, dawn: number) {
    // Pyramiden und Berge
    for (const [x, size] of [[330, 56], [400, 38], [720, 64], [800, 40]]) {
      const px = x - s.dist * 0.1
      for (let y = 0; y < size; y += 4) {
        box('#4a3566', px - y, HORIZON - size + y, y * 2 + 4, 4)
        box('#392a58', px, HORIZON - size + y, y + 4, 4)
      }
    }
    if (s.dist > DESERT - 3000) {
      const scroll = (s.dist - DESERT + 3000) * 0.2
      const color = mix([66, 46, 92], [150, 92, 118], dawn)
      const first = Math.floor(scroll / 12)
      for (let i = Math.max(first, 50); i <= first + W / 12 + 1; i++) {
        const top = 18 + 16 * Math.sin(i * 0.21) + 10 * Math.sin(i * 0.53) + 4 * hash(i)
        box(color, i * 12 - scroll, HORIZON - Math.round(top / 2) * 2, 12, 60)
      }
    }
    // Häuser in Ägypten, Türpfosten und Schwelle mit Blut bestrichen (2Mo 12,7)
    for (let i = 0; i < 24; i++) {
      const x = 40 + i * 172 - s.dist * 0.5
      if (x < -120 || x > W) continue
      const h = 44 + Math.floor(hash(i) * 4) * 4
      box('#8a5a55', x, HORIZON - h, 92, h)
      box('#a87060', x, HORIZON - h, 92, 4)
      box('#6d4550', x + 76, HORIZON - h + 4, 16, h - 4)
      box('#c22f38', x + 24, HORIZON - 32, 24, 32)
      box('#2d1c33', x + 28, HORIZON - 28, 16, 28)
      box('#ffcf6b', x + 56, HORIZON - h + 14, 10, 10)
      if (i % 2) palm(x + 118)
    }
    const soil = s.dist < DESERT - 400 ? 0 : clamp((s.dist - DESERT + 400) / 800)
    const base: RGB = [Math.round(108 + soil * 40), Math.round(76 + soil * 26), Math.round(80 + soil * 6)]
    ground(s, mix(base, [214, 150, 104], dawn), mix([196, 146, 108], [255, 214, 140], dawn), -20, W + 40)
  }

  function palm(x: number) {
    for (let i = 0; i < 9; i++) box('#5c3a3c', x + (i > 4 ? 2 : 0), HORIZON - 6 - i * 6, 6, 6)
    for (const [dx, dy, w] of [[-20, -56, 18], [-26, -52, 10], [6, -56, 20], [20, -52, 12], [-10, -62, 14], [4, -62, 14]]) {
      box('#3f6350', x + dx, HORIZON + dy, w, 4)
    }
  }

  function ground(s: State, fill: string, line: string, x0: number, x1: number) {
    if (x1 <= x0) return
    box(fill, x0, HORIZON, x1 - x0, H - HORIZON)
    box(line, x0, HORIZON, x1 - x0, 2)
    const first = Math.floor(s.dist / 26)
    for (let i = first; i < first + 26; i++) {
      const x = i * 26 - s.dist + hash(i) * 20
      if (x > x0 && x < x1 - 8) box(line, x, HORIZON + 6 + Math.floor(hash(i + 7) * 9) * 2, 2 + Math.floor(hash(i + 3) * 4) * 2, 2)
    }
  }

  /** Pixel, um die der Meeresboden frei liegt: 0 geschlossen, 1 offen. */
  function openness(s: State) {
    if (s.mode === 'parting') return clamp((s.modeFrame - 30) / (PART_FRAMES - 50))
    if (s.mode === 'end') return 1 - clamp((s.modeFrame - 90) / 70)
    return s.seaOpen ? 1 : 0
  }

  function sea(s: State, dawn: number) {
    const x0 = Math.max(-10, SEA + SHORE_X - s.dist)
    const x1 = Math.min(W + 10, END + FAR_SHORE_X - s.dist)
    if (x0 >= W || x1 <= 0) return
    const open = openness(s)
    const top = 116 - open * 98
    ground(s, '#a58462', '#d8b888', x0, x1)
    const wave = (i: number) => Math.round(Math.sin(i * 0.7 + (calm ? 0 : s.frame * 0.06)) * 1.5) * 2
    const first = Math.floor(s.dist / 16)
    const last = first + W / 16 + 1
    for (let i = first; i <= last; i++) {
      const left = Math.max(x0, i * 16 - s.dist)
      const w = Math.min(x1, (i + 1) * 16 - s.dist) - left
      if (w <= 0) continue
      const y = top + wave(i)
      box(mix([28, 78, 134], [48, 128, 168], dawn), left, y, w, HORIZON - y)
      box(mix([42, 112, 164], [84, 168, 190], dawn), left, y + 4, w, open * 26)
      box('#d9f1f2', left, y, w, 4)
      // Fallende Lichtstreifen in der Wand
      if (open > 0.5) {
        const fall = calm ? 0 : s.frame * 1.5
        box('#5fb0cc', left + 4, 30 + ((hash(i) * 80 + fall) % 76), 2, 12)
        box('#174a80', left + 10, 34 + ((hash(i + 40) * 80 + fall * 0.7) % 70), 2, 16)
      }
    }
    if (open === 1) {
      for (let i = 0; i < 3; i++) {
        const x = ((hash(i + 5) * 900 + i * 260 - s.dist * 0.7 - s.frame * 0.4) % 760 + 760) % 760 - 60
        const y = 46 + i * 20
        if (x < x0 || x + 34 > x1) continue
        box('#143f70', x, y, 24, 8)
        box('#143f70', x + 4, y - 2, 14, 12)
        box('#143f70', x + 24, y - 2, 6, 12)
        box('#7fc4d8', x + 4, y + 2, 2, 2)
      }
      box('#17405f', x0, HORIZON - 4, x1 - x0, 4)
    }
  }

  /** Das Wasser vor dem Betrachter. */
  function seaFront(s: State) {
    const x0 = Math.max(-10, SEA + SHORE_X - s.dist)
    const x1 = Math.min(W + 10, END + FAR_SHORE_X - s.dist)
    if (x0 >= W || x1 <= 0) return
    const top = 116 + openness(s) * 28
    const first = Math.floor(s.dist / 16)
    for (let i = first; i <= first + W / 16 + 1; i++) {
      const left = Math.max(x0, i * 16 - s.dist)
      const w = Math.min(x1, (i + 1) * 16 - s.dist) - left
      if (w <= 0) continue
      const y = top + Math.round(Math.sin(i * 0.9 - (calm ? 0 : s.frame * 0.08))) * 2
      box('#2a70a4', left, y, w, H - y)
      box('#d9f1f2', left, y, w, 2)
    }
  }

  function pillarOfFire(s: State) {
    // Voran in der Wüste (2Mo 13,21), dann zwischen Volk und Heer (14,19-20)
    let x = 540 + Math.max(0, DESERT - s.dist) * 0.5
    if (s.mode === 'parting') x = 540 - clamp(s.modeFrame / 60) * 520
    else if (s.seaOpen) x = 20 - Math.max(0, s.dist - SEA - 1700) * 0.2
    if (x > W + 30 || x < -60) return
    const t = calm ? 0 : Math.floor(s.frame / 6)
    g.globalAlpha = 0.18
    box('#ffb347', x - 34, 0, 80, GROUND)
    box('#ffb347', x - 20, 0, 52, GROUND)
    g.globalAlpha = 1
    for (let i = 0; i < 17; i++) {
      const y = i * 8
      const sway = Math.round(hash(i + t) * 4) * 2 - 4
      box('#e2562f', x - 8 + sway, y, 28, 8)
      box('#f79a3c', x - 4 + sway, y, 20, 8)
      box('#ffe08a', x + 2 + sway / 2, y, 8, 8)
    }
  }

  function people(s: State) {
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'B' : 'A'
    const other = frame === 'A' ? 'B' : 'A'
    for (const [who, behind, leg] of [['man', 78, other], ['woman', 40, frame]] as const) {
      const { y, ducking } = follower(s, behind)
      if (ducking) sprite(`${who}Duck${leg}`, s.x - behind - 6, GROUND - 26)
      else sprite(`${who}${running ? leg : 'B'}`, s.x - behind, y)
    }
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    if (s.mode === 'parting') {
      sprite('heroRaised', s.x, s.y)
      for (let i = 0; i < 12; i++) box('#8d5a34', s.x + 34 + i * 2, s.y + 30 - i * 5, 2, 6)
    } else if (s.ducking) sprite(`duck${frame}`, s.x - 6, GROUND - 26)
    else sprite(!running || s.jumping ? 'heroStand' : `hero${frame}`, s.x, s.y)
  }

  function wind(s: State) {
    if (s.mode !== 'parting' || calm) return
    for (let i = 0; i < 26; i++) {
      const x = W - ((hash(i) * W + s.modeFrame * (5 + hash(i + 3) * 6)) % (W + 60))
      box('#d9e8f0', x, 12 + hash(i + 11) * 110, 14 + hash(i + 5) * 26, 2)
    }
  }

  /** Das Haus im Vordergrund: Hier streicht der Spieler den Türrahmen. */
  function house(s: State) {
    const x = 270 - s.dist
    if (x < -200) return
    box('#a8705c', x, 34, 180, 100)
    box('#c98d70', x, 34, 180, 6)
    box('#7d4f50', x + 156, 40, 24, 94)
    box('#ffcf6b', x + 114, 60, 22, 22)
    box('#7d4f50', x + 124, 60, 2, 22)
    box('#2d1c33', x + 40, 60, 40, 74)
    const next = s.mode === 'title' && INTRO[s.line].door && (calm || s.frame % 40 < 24)
    const frame = [[32, 60, 8, 74], [80, 60, 8, 74], [32, 52, 56, 8]]
    frame.forEach(([dx, y, w, h], i) => {
      box(i < s.painted ? '#c22f38' : next && i === s.painted ? '#ffe08a' : '#8d5a34', x + dx, y, w, h)
    })
    if (s.painted === DOOR_PARTS) box('#e0525a', x + 36, 54, 20, 2)
  }

  function finds(s: State) {
    FINDS.forEach((find, i) => {
      const x = HERO_X + find.at - s.dist
      if (s.found[i] || x < -30 || x > W) return
      const y = FIND_Y + (calm ? 0 : Math.round(Math.sin(s.frame * 0.08)) * 2)
      g.globalAlpha = 0.3
      box('#ffe08a', x - 6, y - 2, 36, 28)
      box('#ffe08a', x - 2, y - 6, 32, 36)
      g.globalAlpha = 1
      sprite(find.sprite, x, y)
    })
  }

  /** Schatztruhe am Ziel. Daraus steigt erst das Lamm, dann das Kreuz auf. */
  function treasure(s: State) {
    if (s.mode !== 'end') return
    sprite(s.page ? 'treasureOpen' : 'treasure', 544, GROUND - 30)
    if (!s.page) return
    g.globalAlpha = 0.35
    box('#fff3d0', 548, 0, 32, 114)
    box('#fff3d0', 540, 0, 48, 90)
    g.globalAlpha = 1
    if (s.page < TREASURE.length) return sprite('lamb', 552, 66)
    box('#8d5a34', 560, 44, 8, 54)
    box('#8d5a34', 546, 58, 36, 8)
  }

  /** Sprechblase über der Person, die im Einstieg gerade redet. */
  function speech(s: State) {
    const who = s.mode === 'title' && INTRO[s.line].who
    if (!who) return
    const x = s.x + (who === 'Mose' ? 4 : -36)
    box('#fff3d0', x, 64, 28, 16)
    box('#fff3d0', x + 6, 80, 6, 4)
    for (let i = 0; i < 3; i++) box('#2a1a2e', x + 6 + i * 6, 70, 4, 4)
  }

  return (s: State) => {
    const dawn = Math.round(clamp((s.dist - STUCK) / (END - STUCK)) * 10) / 10
    sky(s, dawn)
    land(s, dawn)
    house(s)
    sea(s, dawn)
    pillarOfFire(s)
    for (const o of s.obstacles) {
      const flap = Math.floor(s.frame / 12) % 2 ? 'A' : 'B'
      if (o.kind === 'jars') {
        sprite('jar', o.x, o.y)
        sprite('jar', o.x + 18, o.y)
      } else sprite(o.kind === 'bird' ? `bird${flap}` : o.kind, o.x, o.y)
    }
    finds(s)
    treasure(s)
    if (s.chased) sprite(Math.floor(s.frame / 5) % 2 && s.mode === 'run' ? 'chariotA' : 'chariotB', 8 - s.lead, GROUND - 44)
    people(s)
    seaFront(s)
    wind(s)
    speech(s)
  }
}
