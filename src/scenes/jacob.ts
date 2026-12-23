import { AWAKE, BETHEL, HOMEWARD, PEACE } from '../chapters/jacob.ts'
import { GROUND, PART_FRAMES, W, follower, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

export function jacobScene({ g, calm, view, box, bands, stars, moon, hills, tree, ground, sprite }: Painter): Scene {
  /** 0 Tag, 1 Nacht: erst Bethel, später am Fluss Jabbok. */
  const night = (s: State) => s.dist <= HOMEWARD
    ? clamp((s.dist - 1500) / 5000) - clamp((s.dist - AWAKE + 200) / 1400)
    : clamp((s.dist - 18300) / 2000) - clamp((s.dist - 22900) / 2600)
  /** Wie deutlich der Traum zu sehen ist. */
  const dream = (s: State) => s.mode === 'parting' ? clamp((s.modeFrame - 20) / (PART_FRAMES - 60))
    : s.seaOpen ? 1 - clamp((s.dist - AWAKE + 500) / 700) : 0

  function heaven(s: State) {
    const seen = dream(s)
    if (!seen) return
    const x = 420 - Math.max(0, s.dist - BETHEL) * 0.012
    const height = HORIZON - view.top
    const foot = view.top + height * seen
    for (let i = 0; i < 4; i++) {
      g.globalAlpha = 0.1 * seen
      box('#fff3c4', x - 34 - i * 18, view.top, 68 + i * 36, height)
    }
    g.globalAlpha = seen
    for (let y = view.top; y < foot; y += 4) {
      const half = 14 + ((y - view.top) / height) * 16
      box('#ffe9a0', x - half, y, 4, 4)
      box('#ffe9a0', x + half - 4, y, 4, 4)
      if (Math.round((y - view.top) / 4) % 4 === 0) box('#fff8e0', x - half, y, half * 2, 4)
    }
    // Engel steigen auf und ab.
    for (let i = 0; i < 6; i++) {
      const way = ((i / 6) * height + (calm ? 0 : s.frame * 0.5)) % height
      const y = view.top + (i & 1 ? way : height - way) - 28
      if (y + 28 < foot) sprite('angel', x + (i & 1 ? 2 : -26), y)
    }
    g.globalAlpha = 1
  }

  function plants(s: State) {
    for (let i = Math.floor((s.dist - 60) / 150); i * 150 < s.dist + W; i++) {
      const at = i * 150 + hash(i) * 70
      if (at > 480 && hash(i + 50) > 0.45) tree(at - s.dist, 1, i)
    }
  }

  /** Am Anfang kocht Jakob, und Esau wartet hungrig. */
  function kitchen(s: State) {
    const x = 270 - s.dist
    if (x < -120) return
    flipped('esauB', x + 74, 88)
    for (let i = 0; i < 5; i++) box(i & 1 ? '#f79a3c' : '#e2562f', x + 6 + i * 6, 128 - (calm ? 0 : hash(i + Math.floor(s.frame / 6)) * 6), 6, 10)
    box('#4a4252', x, 98, 40, 26)
    box('#4a4252', x + 4, 124, 32, 4)
    box('#6a6072', x - 4, 94, 48, 6)
    box('#c8693c', x + 2, 94, 36, 3)
    // Der Löffel wandert mit jedem Tippen auf die andere Seite.
    const next = s.mode === 'title' && s.chapter.intro[s.line].action && (calm || s.frame % 40 < 24)
    box(next ? '#ffe08a' : '#8d5a34', x + (s.taps & 1 ? 28 : 8), 70, 4, 26)
    for (let i = 0; i < s.taps; i++) box('#efe9dc', x + 8 + i * 10, 80 - i * 6 - (calm ? 0 : Math.round(Math.sin(s.frame * 0.08 + i)) * 2), 6, 6)
  }

  function flipped(name: 'esauB', x: number, y: number) {
    g.save()
    g.translate(Math.round(x) + 44, 0)
    g.scale(-1, 1)
    sprite(name, 0, y)
    g.restore()
  }

  function people(s: State) {
    if (s.mode === 'parting') {
      // Jakob schläft, den Kopf auf dem Stein.
      sprite('pillow', s.x - 18, GROUND - 22)
      g.save()
      g.translate(s.x - 4, GROUND + 4)
      g.rotate(-Math.PI / 2)
      sprite('jacobB', 0, 0)
      g.restore()
      return
    }
    const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
    const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    if (s.dist > HOMEWARD) {
      sprite(`child${frame}`, s.x - 72, follower(s, 72) + 16)
      sprite(`rahel${frame}`, s.x - 42, follower(s, 42))
    }
    if (s.dist > PEACE - 800) flipped('esauB', PEACE + 512 - s.dist, 92)
    if (s.hurt && Math.floor(s.hurt / 5) % 2) return
    sprite(`jacob${frame}`, s.x, s.y)
  }

  return {
    pit: '#26305e',
    back(s) {
      const dark = night(s)
      const day: RGB[] = s.dist <= HOMEWARD ? DAWN : DAWN.map((color, i) => mixRGB(BLUE[i], color, clamp((s.dist - 17800) / 1200)))
      bands(day.map((color, i) => mix(color, NIGHT[i], dark)))
      if (dark > 0.3) {
        g.globalAlpha = dark
        stars(s.frame)
        g.globalAlpha = 1
        if (s.dist > HOMEWARD) moon(14)
      }
      if (s.dist > 23000) box('#fff0b8', 400, 116 - clamp((s.dist - 23000) / 2800) * 86, 36, 36)
      const land = (color: RGB) => mix(color, [44, 44, 84], dark * 0.75)
      hills(s.dist, 1, [land([150, 150, 130]), land([140, 146, 96])])
      heaven(s)
      ground(s.dist, land([150, 146, 86]), land([196, 186, 116]), -10, W + 10)
      plants(s)
      kitchen(s)
    },
    platform(s, { x, w, y }) {
      if (dream(s)) {
        // Stufen der Himmelsleiter. Sie steht auf der Erde.
        const bottom = s.pits.some(p => x > p.x && x < p.x + p.w) ? view.bottom : HORIZON + 6
        box('#d9a441', x + 4, y, 6, bottom - y)
        box('#d9a441', x + w - 10, y, 6, bottom - y)
        for (let at = y + 22; at < bottom; at += 18) box('#b98436', x + 4, at, w - 8, 4)
        box('#ffe08a', x, y, w, 8)
        box('#fff8e0', x, y, w, 2)
        return
      }
      const land = (color: RGB) => mix(color, [44, 44, 84], night(s) * 0.6)
      const inPit = s.pits.some(p => x > p.x && x < p.x + p.w)
      box(land([124, 110, 96]), x + 6, y + 6, w - 12, (inPit ? view.bottom : HORIZON + 6) - y - 6)
      for (let dx = 14; dx < w - 20; dx += 38) box(land([104, 92, 84]), x + dx, y + 14 + (dx % 3) * 6, 16, 4)
      box(land([176, 162, 140]), x, y, w, 8)
      box(land([206, 194, 168]), x, y, w, 2)
    },
    front: people,
  }
}
