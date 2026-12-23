import { BEACH, NINEVEH, SHADE, SHIP, SWALLOWED } from '../chapters/jonah.ts'
import { ACTION_TAPS, PART_FRAMES, W, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, clamp, hash, mix, type Painter, type RGB, type Scene } from '../paint.ts'

const STORM: RGB[] = [[44, 52, 82], [62, 74, 104], [84, 98, 124], [112, 128, 146]]
/** In diesem Bild der Verwandlung schnappt der Fisch zu, im zweiten liegt er am Strand. */
const SNAP = 62
const LANDED = 75

export function jonahScene({ g, calm, view, box, bands, clouds, hills, ground, sprite, rainfall }: Painter): Scene {
  const swallowed = (s: State) => s.dist > SWALLOWED || (s.dist === SWALLOWED && s.mode === 'run')
  const spat = (s: State) => s.dist > BEACH || (s.dist === BEACH && (s.mode === 'run' || (s.mode === 'parting' && s.modeFrame > LANDED)))
  const storm = (s: State) => {
    if (s.dist > SWALLOWED) return 0
    return clamp((s.dist - SHIP + 100) / 900) * (s.mode === 'parting' ? 1 - clamp((s.modeFrame - SNAP) / 60) : 1)
  }

  function waves(s: State, top: number, rough: number) {
    box(mix([74, 143, 180], [44, 78, 112], rough), 0, top, W, HORIZON + 6 - top)
    const t = calm ? 0 : s.frame
    for (let row = 0; row < 3; row++) {
      const y = top + row * 12
      const color = mix([(98 - row * 12), 164 - row * 14, 196 - row * 12], [62 - row * 6, 100 - row * 8, 136 - row * 8], rough)
      for (let x = 0; x < W; x += 8) {
        const at = x + s.dist * (0.2 + row * 0.15) + t * (0.4 + rough)
        const h = Math.round(((Math.sin(at * 0.03 + row * 2) + 1) * (2 + rough * 11)) / 2) * 2
        box(color, x, y - h, 8, HORIZON + 6 - y + h)
        if (h > 2 + rough * 17) box('#d9f1f2', x, y - h, 8, 2)
      }
    }
  }

  /** Jafo: Häuser am Hafen. */
  function harbour(s: State) {
    for (let i = 0; i < 16; i++) {
      const x = i * 130 + hash(i) * 50 - 60 - s.dist * 0.7
      if (x < -90 || x > W || i * 130 > 1500) continue
      const h = 34 + Math.floor(hash(i + 4) * 4) * 8
      box(i & 1 ? '#e2c69e' : '#d8b48c', x, HORIZON - h, 78, h + 2)
      box('#b89a7a', x + 62, HORIZON - h, 16, h + 2)
      box('#f4deb6', x - 2, HORIZON - h - 4, 82, 6)
      box('#684a48', x + 14, HORIZON - h + 12, 10, 12)
    }
  }

  /** Mast und Segel, `up` von 0 bis 1 gehisst. */
  function mast(x: number, up: number) {
    box('#6d4430', x, HORIZON - 116, 8, 118)
    box('#8d5a34', x - 46, HORIZON - 112, 100, 6)
    const h = Math.round((up * 72) / 4) * 4
    box('#efe9dc', x - 42, HORIZON - 106, 92, h)
    for (let i = 0; i < 4; i++) box('#c2453d', x - 42 + 10 + i * 24, HORIZON - 106, 8, h)
    if (up < 1) box('#d9cfbe', x - 42, HORIZON - 106 + h, 92, 8)
  }

  function docked(s: State) {
    if (s.mode !== 'title') return
    const bob = calm ? 0 : Math.round(Math.sin(s.frame * 0.04)) * 2
    g.save()
    g.translate(0, bob)
    mast(410, s.taps / ACTION_TAPS)
    for (let y = 0; y < 28; y += 4) box(y < 8 ? '#b0713f' : '#8d5a34', 310 + y, HORIZON - 28 + y, 210 - y * 2, 4)
    g.restore()
  }

  /** Das Deck unter den Füßen, dahinter Reling, Masten und Seeleute. */
  function deck(s: State) {
    const from = Math.max(0, SHIP + 150 - s.dist)
    if (from > W) return
    for (let i = Math.floor((s.dist - 80) / 620); i * 620 < s.dist + W; i++) if (i * 620 > SHIP + 250) mast(i * 620 - s.dist, storm(s) > 0.6 ? 0.25 : 1)
    box('#8d5a34', from, HORIZON - 18, W - from, 4)
    for (let i = Math.floor(s.dist / 40); i * 40 < s.dist + W; i++) if (i * 40 - s.dist >= from) box('#6d4430', i * 40 - s.dist, HORIZON - 18, 4, 20)
    for (const at of [6050, 6100, 7000, SWALLOWED - 100, SWALLOWED - 55]) {
      const x = at + 150 - s.dist
      if (x > -40 && x < W) sprite(at % 100 ? 'masonB' : 'builderB', x, HORIZON - 44)
    }
    box('#a5703f', from, HORIZON, W - from, view.bottom - HORIZON + 4)
    box('#c98d4e', from, HORIZON, W - from, 2)
    for (let y = HORIZON + 8; y < HORIZON + 34; y += 8) box('#8d5a34', from, y, W - from, 2)
    for (let i = Math.floor(s.dist / 60); i * 60 < s.dist + W; i++) for (let row = 0; row < 3; row++) {
      const x = i * 60 + ((row * 23) % 60) - s.dist
      if (x > from) box('#8d5a34', x, HORIZON + 2 + row * 8, 2, 8)
    }
    box('#6d4430', from, HORIZON + 34, W - from, view.bottom - HORIZON)
    for (let y = HORIZON + 48; y < view.bottom; y += 14) box('#5a3626', from, y, W - from, 2)
  }

  /** Der große Fisch, Maul nach links bei `x`. */
  function bigFish(x: number, y: number, open: number) {
    for (let dy = -40; dy < 40; dy += 4) {
      const half = Math.sqrt(1 - (dy / 42) ** 2)
      const bite = Math.abs(dy) < open * 24 ? (open * 24 - Math.abs(dy)) * 1.8 : 0
      const from = x + 80 - half * 80 + bite
      box(dy < 8 ? '#35668c' : '#8fb6c4', from, y + dy, x + 80 + half * 130 - from, 4)
    }
    box('#28506f', x + 60, y - 48, 50, 10)
    for (let i = 0; i < 7; i++) box('#28506f', x + 196 + i * 6, y - 4 - i * 5, 8, 8 + i * 10)
    box('#ffffff', x + 46, y - 22, 12, 12)
    box('#181436', x + 46, y - 18, 6, 6)
    box('#28506f', x + 92, y + 6, 36, 8)
  }

  /** Jona fliegt über Bord, und der Fisch schnappt ihn auf. */
  function overboard(s: State) {
    if (s.mode !== 'parting' || s.question) return
    const f = s.modeFrame
    if (f <= SNAP) {
      const t = f / SNAP
      sprite('jonahB', s.x + 130 * t, s.y - 40 * t - 60 * Math.sin(Math.PI * t))
    }
    if (f > 30) bigFish(270 + (SNAP - f) * 1.6, 76 + ((f - 76) / 30) ** 2 * 44, f < SNAP ? 1 : 0)
  }

  function belly(s: State) {
    bands(['#3a1a34', '#4a2038', '#5c283e', '#6e3244'])
    for (let i = Math.floor((s.dist * 0.6 - 60) / 120); i * 120 < s.dist * 0.6 + W; i++) {
      const x = i * 120 - s.dist * 0.6
      for (let y = view.top; y < HORIZON; y += 6) {
        const bend = Math.round((((y - 30) / 95) ** 2 * 26) / 2) * 2
        box('#a8737a', x - bend, y, 10, 6)
        box('#d0a09c', x - bend, y, 4, 6)
      }
    }
    // Ein paar leuchtende Tierchen und Luftblasen
    for (let i = 0; i < 12; i++) {
      const drift = calm ? 0 : Math.sin(s.frame * 0.02 + i) * 6
      const x = (((hash(i) * 900 - s.dist * 0.4) % 700) + 700) % 700 - 50
      box(i % 3 ? '#8fd6c8' : '#ffe08a', x, 16 + hash(i + 9) * 80 + drift, 4, 4)
    }
    ground(s.dist, '#8c4450', '#c07a78', -10, W + 10)
  }

  function nineveh(s: State) {
    const scroll = s.dist * 0.4
    const start = NINEVEH * 0.4 + 330
    for (let i = Math.floor((scroll - 150) / 140); i * 140 < scroll + W; i++) {
      const at = i * 140
      if (at < start) continue
      const x = at - scroll
      for (let k = 0; k < 2; k++) {
        const h = 62 + Math.floor(hash(i * 2 + k) * 4) * 10
        box(k ? '#b98a68' : '#c79a74', x + k * 66, HORIZON - h, 58, h)
        box('#e0b98c', x + k * 66 - 2, HORIZON - h - 4, 62, 6)
        box('#5d4048', x + k * 66 + 24, HORIZON - h + 12, 10, 12)
      }
      box('#d2a068', x, HORIZON - 40, 140, 42)
      for (let dx = 0; dx < 140; dx += 20) box('#d2a068', x + dx, HORIZON - 48, 12, 8)
      box('#3d6fa8', x, HORIZON - 34, 140, 6)
      for (let dx = 6; dx < 140; dx += 20) box('#e9b44c', x + dx, HORIZON - 33, 4, 4)
      // Türme mit blauen Ziegeln
      box('#bd8a58', x + 100, HORIZON - 74, 34, 76)
      for (let dx = 0; dx < 34; dx += 12) box('#bd8a58', x + 100 + dx, HORIZON - 82, 8, 8)
      box('#3d6fa8', x + 100, HORIZON - 66, 34, 6)
      box('#4a3040', x + 110, HORIZON - 50, 12, 16)
    }
    // Die Menschen tragen Sacktuch, vom Größten bis zum Kleinsten (Jona 3,5).
    for (let i = 0; i < 9; i++) {
      const x = 19950 + i * 330 + hash(i) * 90 - s.dist
      if (x > -40 && x < W) sprite((['josephSlaveB', 'noomiB', 'childB'] as const)[i % 3], x, HORIZON - (i % 3 === 2 ? 28 : 42))
    }
  }

  function beached(s: State) {
    const x = BEACH - s.dist
    if (x < -300) return
    box('#4a8fb4', x - 200, HORIZON - 6, 290, 16)
    for (let i = 0; i < 7; i++) box('#d9f1f2', x - 60 + i * 21, HORIZON - 4 + (i % 3) * 5, 14, 2)
    g.save()
    g.translate(x + 96, 0)
    g.scale(-1, 1)
    bigFish(0, HORIZON - 34, s.mode === 'parting' ? 1 - clamp((s.modeFrame - 130) / 20) : 0)
    g.restore()
  }

  function plant(s: State) {
    const x = SHADE + 180 - s.dist
    if (x > W + 40) return
    box('#6d8b3c', x + 30, HORIZON - 84, 8, 86)
    for (const [dx, y, w] of [[-26, 92, 60], [30, 100, 66], [-8, 112, 70], [-34, 74, 54], [38, 78, 50]]) {
      box('#4f9148', x + dx, HORIZON - y, w, 14)
      box('#6fb45c', x + dx + 6, HORIZON - y - 4, w - 16, 8)
    }
  }

  function dark(alpha: number) {
    if (alpha <= 0) return
    g.globalAlpha = Math.min(1, alpha)
    box('#1c1026', -10, view.top - 4, W + 20, view.bottom - view.top + 8)
    g.globalAlpha = 1
  }

  return {
    pit: '#2f6f98',
    back(s) {
      if (swallowed(s) && !spat(s)) return belly(s)
      if (spat(s)) {
        const heat = clamp((s.dist - 22500) / 2500)
        bands(BLUE.map((color, i) => mix(color, DAWN[i], heat * 0.8)))
        clouds(s.dist, 0.8 - heat * 0.4)
        hills(s.dist, 1, ['#d8c094', '#c6a672'])
        nineveh(s)
        ground(s.dist, '#cfab72', '#ecd29c', -10, W + 10)
        beached(s)
        return plant(s)
      }
      const rough = storm(s)
      bands(BLUE.map((color, i) => mix(color, STORM[i], rough)))
      clouds(s.dist, 0.9 - rough * 0.4)
      // Das Schiff schaukelt im Sturm.
      if (!calm && s.mode === 'run') g.translate(0, Math.round(Math.sin(s.frame * 0.05) * rough * 2))
      waves(s, 88, rough)
      harbour(s)
      docked(s)
      ground(s.dist, '#cfab72', '#ecd29c', -10, Math.min(W + 10, SHIP + 150 - s.dist))
      overboard(s)
      deck(s)
    },
    platform(_, { x, w, y }) {
      box('#b08a5c', x + 4, y + 6, w - 8, HORIZON - y)
      for (let dx = 12; dx < w - 20; dx += 34) box('#96724a', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      box('#dcbc84', x, y, w, 8)
    },
    front(s) {
      const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
      const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
      const f = s.mode === 'parting' ? s.modeFrame : 0
      const flying = f && s.question && f > LANDED ? clamp((f - LANDED - 15) / 40) : 1
      if ((!f || s.question) && (!s.hurt || Math.floor(s.hurt / 5) % 2 === 0)) {
        sprite(`jonah${frame}`, s.x - 70 * (1 - flying), s.y - 18 * (1 - flying) - 34 * Math.sin(Math.PI * flying))
      }
      rainfall(s.frame, storm(s))
      if (f) dark(s.question ? 1.3 - Math.abs(f - LANDED) / 22 : (f - PART_FRAMES + 60) / 50)
      else if (s.dist < SWALLOWED + 400 && swallowed(s)) dark(1 - (s.dist - SWALLOWED) / 300)
    },
  }
}
