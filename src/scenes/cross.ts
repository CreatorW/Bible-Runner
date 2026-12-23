import { CURTAIN, DARK, GOLGOTHA, TOMB, TURN } from '../chapters/cross.ts'
import { ACTION_TAPS, HERO_X, W, type State } from '../game.ts'
import { HORIZON, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const GREY: RGB[] = [[104, 122, 150], [140, 154, 174], [176, 184, 194], [204, 204, 202]]
const BLACK: RGB[] = [[14, 12, 24], [20, 18, 34], [30, 26, 44], [52, 42, 58]]
const DUSK: RGB[] = [[40, 40, 78], [74, 62, 104], [126, 90, 122], [190, 134, 128]]
const MOURNERS = ['womanB', 'noomiB', 'womanB', 'manB'] as const

export function crossScene({ g, calm, view, box, bands, clouds, hills, ground, sprite }: Painter): Scene {
  const dark = (s: State) => clamp((s.dist - DARK) / 400) * (1 - clamp((s.dist - CURTAIN - 300) / 900))
  const evening = (s: State) => clamp((s.dist - CURTAIN - 300) / 900)

  /** Der Hügel mit den drei Kreuzen, nur als Umriss. Mehr zeigt das Bild mit Absicht nicht. */
  function golgotha(s: State) {
    const x = Math.round(400 - (s.dist - GOLGOTHA) * 0.05 - Math.max(0, s.dist - 4700) * 0.3)
    if (x < -160) return
    const night = dark(s)
    const land = mix(mixRGB([112, 112, 104], [84, 66, 88], evening(s)), [16, 13, 26], night)
    for (let i = 0; i < 9; i++) box(land, x - 150 + i * 14, HORIZON - 6 - i * 5, 300 - i * 28, 8 + i * 5)
    const raised = clamp((s.dist - GOLGOTHA) / 300)
    if (!raised) return
    // Hinter dem mittleren Kreuz bleibt auch im Dunkeln ein Schein.
    if (night) for (const r of [54, 38, 22]) {
      g.globalAlpha = night * 0.1
      box('#f3d9a0', x - r, HORIZON - 98 - r * 0.7, r * 2, r * 1.6)
    }
    g.globalAlpha = raised
    const wood = mix([62, 44, 42], [6, 5, 12], night)
    for (const [dx, h, y] of [[-56, 40, 30], [0, 58, 46], [56, 40, 30]]) {
      const size = dx ? 4 : 6
      box(wood, x + dx - size / 2, HORIZON - y - h, size, h + 6)
      box(wood, x + dx - h * 0.3, HORIZON - y - h * 0.74, h * 0.6, size)
    }
    g.globalAlpha = 1
  }

  function temple(s: State) {
    const x = Math.round(660 - (s.dist - 4600) * 0.4)
    if (x > W + 90 || x < -90) return
    const stone = (color: RGB) => mix(color, [44, 38, 58], 0.65 * (1 - evening(s) * 0.4))
    box(stone([232, 218, 194]), x - 80, HORIZON - 112, 160, 114)
    box(stone([233, 180, 76]), x - 80, HORIZON - 116, 160, 6)
    // Der Riss läuft von oben nach unten, dann fällt Licht heraus.
    const torn = clamp((s.dist - CURTAIN - 60) / 260)
    box('#ffe9b0', x - 32, HORIZON - 92, 64, 94)
    for (let i = 0; i < 16; i++) {
      const open = Math.round(clamp(torn * 2 - i / 16) * 9) * 2
      const jag = open ? (i % 2) * 4 : 0
      const y = HORIZON - 92 + i * 6
      box('#6a3d86', x - 32, y, 32 - open + jag, 6)
      box('#6a3d86', x + open + jag, y, 32 - open - jag, 6)
      for (const dx of [-26, -14, 24]) if (Math.abs(dx) > open + 4) box('#8d5aa8', x + dx, y, 3, 6)
    }
    box(stone([233, 180, 76]), x - 36, HORIZON - 96, 72, 5)
  }

  function people(s: State) {
    // Am Weg stehen und gehen Menschen mit, weiter vorn wird es leer.
    for (let i = Math.floor((s.dist - 60) / 90); i * 90 < s.dist + W; i++) {
      const at = i * 90 + hash(i) * 40
      if (at < 420 || at > GOLGOTHA + 500) continue
      sprite(i % 5 === 4 ? 'romanB' : MOURNERS[i & 3], at - s.dist, HORIZON - 42)
    }
    const captain = 5600 + 330 - s.dist
    if (captain > -40 && captain < W) sprite('romanB', captain, HORIZON - 42)
  }

  function tomb(s: State) {
    const x = Math.round(330 + (TOMB - s.dist) * 0.45)
    if (x > W + 40) return
    for (let i = 0; i < 12; i++) box(i & 1 ? '#6d6072' : '#685b6e', x - 20 + Math.round(i * i * 0.6), HORIZON - i * 9 - 8, 290 - Math.round(i * i * 1.5), 10)
    for (let i = 0; i < 18; i++) box('#5a4e62', x + 40 + hash(i) * 130, HORIZON - 8 - hash(i + 30) * 80, 16, 3)
    box('#1a1424', x + 92, HORIZON - 52, 28, 54)
    const gap = Math.round((1 - clamp((s.dist - 6450) / 300)) * 30) * 2
    const cx = x + 106 + gap
    // Zuletzt schimmert Licht um den Stein.
    if (s.mode === 'end' && s.page >= 3) for (const r of [48, 42, 38]) {
      g.globalAlpha = 0.25
      box('#ffe9b0', cx - r, HORIZON - 30 - r * 0.7, r * 2, r * 1.4)
      box('#ffe9b0', cx - r * 0.7, HORIZON - 30 - r, r * 1.4, r * 2)
      g.globalAlpha = 1
    }
    for (let dy = -34; dy < 34; dy += 4) {
      const half = Math.round(Math.sqrt(34 * 34 - (dy + 2) ** 2) / 2) * 2
      box('#a396a4', cx - half, HORIZON - 30 + dy, half * 2, 4)
      box('#857888', cx + half - 8, HORIZON - 30 + dy, 8, 4)
    }
    for (const [dx, dy] of [[-14, -12], [6, 4], [-8, 14], [12, -18]]) box('#857888', cx + dx, HORIZON - 30 + dy, 8, 3)
    sprite('josefB', x + 6 + (gap ? 40 : 0), HORIZON - 42)
    sprite('womanB', x - 50, HORIZON - 42)
    sprite('noomiB', x - 82, HORIZON - 42)
  }

  /** Das Kreuz auf der Schulter */
  function carried(x: number, y: number) {
    for (let j = -5; j <= 5; j++) box(j > 0 ? '#7d4e2e' : '#8d5a34', x + 18 + j * 2, y + 16 + j * 5, 8, 6)
    for (let i = 0; i < 17; i++) {
      box('#8d5a34', x - 62 + i * 6, y + 46 - i * 2.4, 8, 8)
      box('#a5703f', x - 62 + i * 6, y + 46 - i * 2.4, 8, 2)
    }
  }

  return {
    back(s) {
      const night = dark(s)
      const late = evening(s)
      bands(GREY.map((color, i) => mix(mixRGB(color, DUSK[i], late), BLACK[i], night)))
      clouds(s.dist, 0.5 * (1 - night) * (1 - late * 0.5))
      const land = (color: RGB) => mix(mixRGB(color, [84, 66, 88], late * 0.7), [18, 15, 28], night * 0.85)
      hills(s.dist * 0.6, 1, [land([146, 150, 142]), land([128, 130, 118])])
      golgotha(s)
      ground(s.dist, land([150, 138, 116]), land([184, 170, 144]), -10, W + 10)
      if (night) {
        g.globalAlpha = night * 0.35
        box('#0e0a1a', 0, HORIZON - 46, W, view.bottom - HORIZON + 46)
        g.globalAlpha = 1
      }
      temple(s)
      people(s)
      tomb(s)
    },
    front(s) {
      const pose = s.busy && s.mode === 'run' && !calm && Math.floor(s.frame / 13) % 2 ? 'A' : 'B'
      // Jesus geht voraus. Zu den Frauen dreht er sich um.
      const ahead = HERO_X + 120 + Math.max(0, s.dist - 1550) * 1.6
      if (ahead < W && s.mode !== 'end') {
        const turned = s.dist >= TURN && s.dist < TURN + 320
        g.save()
        g.translate(Math.round(ahead) + (turned ? 40 : 0), 0)
        if (turned) g.scale(-1, 1)
        sprite(`jesus${turned ? 'B' : pose}`, 0, 92)
        g.restore()
        sprite(`roman${pose}`, ahead + 84, 92)
      }
      if (s.dist < GOLGOTHA) carried(s.x, s.y + (ACTION_TAPS - s.taps) * 4)
      sprite(`simon${pose}`, s.x, s.y)
    },
  }
}
