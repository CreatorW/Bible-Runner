import { DESCENT, GATE, SIGNS_AT, THRONE } from '../chapters/newCreation.ts'
import { BASE_Y, PART_FRAMES, W, follower, type State } from '../game.ts'
import { BLUE, HORIZON, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'
import type { Name } from '../sprites.ts'
import { spark } from './spark.ts'

/** So dunkel wie am Anfang von Kapitel 1 */
const DARK: RGB[] = [[10, 8, 24], [12, 10, 28], [16, 13, 34], [20, 17, 42]]
const GLORY: RGB[] = [[150, 190, 236], [202, 200, 238], [250, 214, 214], [255, 238, 190]]
const COLORS = ['#d9534a', '#ef9a45', '#f5d765', '#69b36a', '#4a8fd0', '#7a66b8']
const SIGNS: Name[] = ['rainbow', 'star', 'tables', 'crown', 'cup']

/** Wer unterwegs dazukommt, in der Reihenfolge der Kapitel. Ohne A oder B am Ende: Die Beine wechseln. */
const GUESTS: [label: string, ...who: string[]][] = [
  ['Adam und Eva', 'adamFur', 'eveFur'], ['Noah', 'noah', 'noahWife'], ['Abraham und Sara', 'abraham', 'sara'],
  ['Jakob und Rahel', 'jacob', 'rahel'], ['Josef', 'josephCoat'], ['Mose', 'hero'], ['Josua', 'joshua'], ['Rahab', 'rahab'],
  ['Rut und Boas', 'rut', 'boas'], ['David', 'david'], ['Elia', 'elijah'], ['Jona', 'jonah'], ['Daniel', 'daniel'], ['Nehemia', 'nehemiah'],
  ['Maria und Josef', 'maria', 'josef'], ['Hirte', 'shepherd'], ['Andreas', 'andreas'], ['Petrus', 'mason'], ['Simon', 'simon'], ['Paulus', 'paul'],
  ['Kinder', 'child', 'child'],
]
const CROWD = GUESTS.flatMap(([label, ...who], i) => who.map((name, k) => ({
  name, label: k ? '' : label, pair: who.length > 1, at: (i < 10 ? 1000 + i * 680 : 9000 + (i - 10) * 640) + k * 34,
})))
const SLOT = (W - 40) / CROWD.length

export function newCreationScene(painter: Painter): Scene {
  const { g, calm, view, box, bands, clouds, hills, tree, ground, sprite, rainbow } = painter
  const inside = (s: State) => clamp((s.dist - GATE - 100) / 900)

  function meadow(s: State) {
    for (let i = Math.floor((s.dist - 60) / 62); i * 62 < s.dist + W; i++) {
      const at = i * 62 + hash(i) * 30
      const x = at - s.dist
      if (at > GATE + 200) continue
      if (hash(i + 50) > 0.72) tree(x, clamp((W + 20 - x) / 140), i)
      else for (const [k, [dx, h]] of [[0, 10], [10, 14], [20, 8]].entries()) {
        box('#4d8a45', x + dx, HORIZON + 4 - h, 2, h)
        box(COLORS[(i + k + 600) % 6], x + dx - 2, HORIZON - h, 6, 6)
      }
    }
    // Löwe und Lamm nebeneinander
    for (let i = 0; i < 4; i++) {
      const x = 5900 + i * 420 - s.dist
      sprite('lion', x, HORIZON - 22)
      sprite('lamb', x + 44, HORIZON - 20)
    }
  }

  /** Die Stadt von Weitem. Sie kommt herab und wird beim Näherkommen größer. */
  function farCity(s: State) {
    const down = s.mode === 'parting' ? clamp(s.modeFrame / (PART_FRAMES - 40)) : s.seaOpen || s.dist > DESCENT ? 1 : 0
    const alpha = 1 - clamp((s.dist - GATE - 60) / 300)
    if (!down || !alpha) return
    const near = 0.6 + 0.4 * clamp((s.dist - DESCENT) / (GATE - DESCENT))
    const ease = 1 - (1 - down) ** 3
    const floor = HORIZON + 2 - (1 - ease) * (HORIZON - view.top + 120)
    const at = (color: string, x: number, y: number, w: number, h: number) => box(color, 340 + x * near, floor - y * near, w * near, h * near)
    g.globalAlpha = alpha * 0.25
    for (const r of [250, 210]) at('#fff3c0', -r, 128, r * 2, 128)
    g.globalAlpha = alpha
    for (let i = 0; i < 13; i++) {
      const h = 58 + Math.round(hash(i + 7) * 5) * 6 + (6 - Math.abs(i - 6)) * 4
      at(['#f5d06a', '#ffe08a', '#ecc05a'][i % 3], -186 + i * 29, h, 27, h)
      at('#fff3c0', -186 + i * 29, h + 4, 27, 5)
      for (let k = 0; k < 3; k++) at('#fffbe6', -178 + i * 29, h - 10 - k * 13, 8, 7)
    }
    at('#a8e0cc', -204, 40, 408, 40)
    at('#d2f4e6', -204, 44, 408, 5)
    for (let i = 0; i < 12; i++) at(COLORS[i % 6], -204 + i * 34, 7, 32, 7)
    for (const x of [-130, 0, 130]) {
      at('#ffffff', x - 17, 33, 34, 33)
      at('#fff0b0', x - 11, 27, 22, 27)
    }
    g.globalAlpha = 1
  }

  /** Das Perlentor. Es steht immer offen. */
  function gate(s: State) {
    const x = GATE + 390 - s.dist
    if (x > W || x < -330) return
    box('#a8e0cc', x, HORIZON - 104, 320, 106)
    box('#d2f4e6', x - 6, HORIZON - 112, 332, 10)
    for (let i = 0; i < 24; i++) box('#92d0bc', x + 8 + hash(i) * 280, HORIZON - 92 + hash(i + 30) * 70, 22, 3)
    for (let i = 0; i < 12; i++) box(COLORS[i % 6], x + i * 27, HORIZON - 10, 25, 12)
    for (const [half, h, color] of [[62, 82, '#e6dcf0'], [56, 86, '#ffffff'], [46, 76, '#fff3c0']] as const) {
      box(color, x + 160 - half, HORIZON - h, half * 2, h + 2)
      box(color, x + 160 - half + 10, HORIZON - h - 6, half * 2 - 20, 6)
    }
  }

  function innerCity(s: State) {
    const scroll = s.dist * 0.5
    const start = GATE * 0.5 + 560
    for (let i = Math.floor((scroll - 80) / 62); i * 62 < scroll + W; i++) {
      if (i * 62 < start) continue
      const x = i * 62 - scroll
      const h = 56 + Math.floor(hash(i) * 5) * 9
      box(['#f7d981', '#ffe6a0', '#f0cc70'][((i % 3) + 3) % 3], x, HORIZON - h, 58, h + 2)
      box('#fff6d0', x - 2, HORIZON - h - 5, 62, 6)
      for (let k = 0; k < 6; k++) box(k === i % 6 ? COLORS[i % 6] : '#fffbe6', x + 9 + (k % 3) * 16, HORIZON - h + 10 + Math.floor(k / 3) * 18, 8, 11)
    }
    const from = Math.max(-10, GATE + 720 - s.dist)
    if (from > W) return
    // Der Strom und an beiden Ufern Bäume des Lebens
    for (let i = Math.floor((s.dist - 60) / 170); i * 170 < s.dist + W; i++) if (i * 170 > GATE + 760) tree(i * 170 - s.dist, 1.35, i)
    box('#6cc4e8', from, HORIZON - 14, W + 10 - from, 14)
    const t = calm ? 0 : s.frame * 0.8
    for (let i = 0; i < 16; i++) {
      const x = ((hash(i) * 900 - s.dist - t) % 660 + 660) % 660 - 30
      if (x > from) box('#e2f8ff', x, HORIZON - 12 + (i % 3) * 4, 22, 2)
    }
  }

  /** Die fünf Bundeszeichen aus dem ganzen Spiel */
  function covenants(s: State) {
    SIGNS.forEach((name, i) => {
      const x = SIGNS_AT + i * 420 - s.dist
      if (x < -60 || x > W) return
      box('#fff6d0', x + 8, 44, 12, HORIZON - 44)
      box('#f0cc70', x + 16, 44, 4, HORIZON - 44)
      box('#fff6d0', x - 4, 38, 36, 6)
      g.globalAlpha = 0.5
      box('#ffffff', x - 8, 4, 44, 32)
      g.globalAlpha = 1
      sprite(name, x + 2, 10)
    })
  }

  /** Der Thron im Licht, darüber der Regenbogen (Offb 4,3). Jesus steht mitten darin. */
  function throne(s: State) {
    const x = THRONE + 270 - s.dist
    if (x > W + 200) return
    rainbow(x, HORIZON - 20, 128)
    const pulse = calm ? 0 : Math.round(Math.sin(s.frame * 0.05) * 2) * 2
    for (const [r, alpha] of [[92, 0.3], [70, 0.4], [48, 0.6], [30, 0.8]]) {
      g.globalAlpha = alpha
      box('#fffbe6', x - r - pulse, HORIZON - 72 - r * 0.7, (r + pulse) * 2, r * 1.4)
      box('#fffbe6', x - r * 0.7, HORIZON - 72 - r - pulse, r * 1.4, (r + pulse) * 2)
    }
    g.globalAlpha = 1
    for (let i = 0; i < 4; i++) box(['#e8b84e', '#f5cf6a', '#e8b84e', '#f5cf6a'][i], x - 40 - i * 16, HORIZON - 50 + i * 13, 80 + i * 32, 13)
    sprite('jesusB', x - 22, HORIZON - 94)
  }

  /** Wer dazugekommen ist, läuft mit. Springt der Funke, geht der Sprung wie eine Welle durch alle. */
  function crowd(s: State) {
    const moving = s.mode === 'run'
    CROWD.forEach(({ name, at, label, pair }, i) => {
      const slot = 4 + i * SLOT
      const x = Math.max(slot, at - s.dist + 200)
      if (x > W + 60) return
      const joined = x === slot
      const child = name === 'child'
      const hop = joined ? BASE_Y - follower(s, Math.abs(slot - s.x) + 20) : 0
      const joy = !moving && s.mode !== 'title' && !calm ? Math.max(0, Math.round(Math.sin(s.frame * 0.12 + i * 1.7) * 3)) * 2 : 0
      const leg = joined && moving && Math.floor(s.frame / 5 + i) % 2 ? 'A' : 'B'
      const y = HORIZON - (child ? 24 : 42) + (i & 1) * 6 - hop * 0.7 - joy
      sprite((child ? (i & 1 ? 'childA' : 'childB') : name + leg) as Name, x, y)
      if (!label || joined) return
      g.font = '20px Pixel'
      const w = g.measureText(label).width
      const left = x + (pair ? 39 : 22) - w / 2
      box('#181436', left - 6, HORIZON - 104, w + 12, 22)
      g.fillStyle = '#ffe08a'
      g.fillText(label, Math.round(left), HORIZON - 88)
    })
  }

  return {
    back(s) {
      const dawn = clamp((s.dist - 60) / 700)
      const glory = inside(s)
      bands(BLUE.map((color, i) => mix(mixRGB(DARK[i], color, dawn), GLORY[i], glory)))
      clouds(s.dist, dawn * 0.9)
      hills(s.dist, dawn * (1 - glory), ['#9cd0a4', '#74b878'])
      farCity(s)
      innerCity(s)
      ground(s.dist, mix(mixRGB([20, 18, 44], [112, 178, 88], dawn), [240, 200, 100], glory), mix(mixRGB([44, 40, 80], [170, 220, 118], dawn), [255, 236, 170], glory), -10, W + 10)
      if (dawn > 0.2) meadow(s)
      gate(s)
      covenants(s)
      throne(s)
      crowd(s)
    },
    front: spark(painter, COLORS),
  }
}
