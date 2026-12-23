import { BABYLON, DAYLIGHT, DEN, FURNACE, HOPE, OLD, STATUE } from '../chapters/daniel.ts'
import { ACTION_TAPS, W, follower, watch, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

const ASH: RGB[] = [[96, 98, 116], [132, 130, 142], [168, 160, 160], [204, 188, 172]]
/** Ab diesem Bild der Verwandlung ist Daniel in der Grube. */
const FALL = 70
const LIONS = [17960, 18180, 18390, 18600, 18790]

export function danielScene({ g, calm, view, box, bands, clouds, hills, ground, sprite }: Painter): Scene {
  const inDen = (s: State) => s.dist > DEN || (s.dist === DEN && (s.mode === 'run' || (s.mode === 'parting' && s.modeFrame > FALL)))

  /** Trümmer von Jerusalem mit Rauch */
  function ruins(s: State) {
    for (let i = 0; i < 12; i++) {
      const x = i * 120 + hash(i) * 40 - 50 - s.dist * 0.5
      if (x < -100 || x > W) continue
      for (let k = 0; k < 5; k++) box(k & 1 ? '#8f8078' : '#a09086', x + k * 16, HORIZON - 12 - Math.floor(hash(i * 5 + k) * 7) * 6, 16, 60)
      if (i % 2) continue
      for (let k = 0; k < 9; k++) {
        const rise = (hash(i + k) * 90 + (calm ? 0 : s.frame * 0.3)) % 90
        g.globalAlpha = 0.4 * (1 - rise / 90)
        box('#4a4450', x + 24 + (hash(k) - 0.5) * 20 + rise * 0.3, HORIZON - 50 - rise, 18 + rise * 0.3, 10)
      }
      g.globalAlpha = 1
    }
    box(mix([176, 160, 128], [196, 176, 118], clamp(s.dist / 4000)), 0, HORIZON, W, 60)
  }

  function palm(x: number, i: number) {
    const h = 52 + Math.floor(hash(i) * 5) * 6
    for (let y = 0; y < h; y += 6) box(y % 12 ? '#8d5a34' : '#a5703f', x + Math.floor(y / 18) * 2, HORIZON + 2 - y - 6, 7, 6)
    const cx = x + Math.floor(h / 18) * 2
    for (const [dx, dy, w] of [[-26, 2, 16], [-18, -4, 22], [2, -10, 8], [6, -4, 22], [18, 2, 16], [-22, 8, 6], [28, 8, 6]]) box('#5f8f45', cx + dx, HORIZON - h + dy, w, 6)
    box('#c8693c', cx - 2, HORIZON - h + 6, 10, 5)
  }

  /** Mauern mit blauen Ziegeln, dahinter der Stufenturm. */
  function babylon(s: State) {
    const scroll = s.dist * 0.4
    const start = BABYLON * 0.4 + 200
    const tower = (at: number) => {
      const x = at - scroll
      if (at > start && x > -240 && x < W) for (let k = 0; k < 5; k++) {
        box(k & 1 ? '#c99a68' : '#d8ac78', x + k * 20, HORIZON - 40 - k * 20, 220 - k * 40, 22)
        box('#e8c490', x + k * 20, HORIZON - 40 - k * 20, 220 - k * 40, 3)
      }
    }
    for (let i = 2; i < 12; i++) tower(i * 1000 + 100)
    for (let i = Math.floor((scroll - 180) / 180); i * 180 < scroll + W; i++) {
      const at = i * 180
      if (at < start) continue
      const x = at - scroll
      box('#35608f', x, HORIZON - 46, 180, 48)
      for (let dx = 0; dx < 180; dx += 18) box('#35608f', x + dx, HORIZON - 54, 10, 8)
      box('#e9b44c', x, HORIZON - 40, 180, 3)
      box('#e9b44c', x, HORIZON - 10, 180, 3)
      for (let dx = 10; dx < 120; dx += 24) {
        box('#efe9dc', x + dx, HORIZON - 28, 6, 6)
        box('#e9b44c', x + dx + 2, HORIZON - 26, 2, 2)
      }
      box('#2b5080', x + 128, HORIZON - 84, 46, 86)
      for (let dx = 0; dx < 46; dx += 18) box('#2b5080', x + 128 + dx, HORIZON - 92, 10, 8)
      box('#e9b44c', x + 128, HORIZON - 78, 46, 3)
      for (let y = 66; y > 20; y -= 18) box('#d9a441', x + 142, HORIZON - y, 16, 8)
    }
  }

  function statue(s: State) {
    const x = STATUE + 300 - s.dist
    if (x < -240 || x > W + 60) return
    box('#a89a86', x - 14, HORIZON - 12, 66, 14)
    box('#d9a441', x + 4, HORIZON - 62, 12, 50)
    box('#d9a441', x + 22, HORIZON - 62, 12, 50)
    box('#e9b44c', x, HORIZON - 100, 38, 42)
    box('#d9a441', x - 8, HORIZON - 98, 8, 36)
    box('#d9a441', x + 38, HORIZON - 98, 8, 36)
    box('#f5d765', x + 10, HORIZON - 120, 18, 20)
    box('#e9b44c', x + 8, HORIZON - 128, 22, 10)
    box('#8d5a34', x + 14, HORIZON - 112, 3, 3)
    box('#8d5a34', x + 22, HORIZON - 112, 3, 3)
  }

  /** Der Ofen: Im Feuer stehen vier (Dan 3,25). */
  function furnace(s: State) {
    const x = FURNACE + 330 - s.dist
    if (x < -260 || x > W) return
    for (let y = 0; y < 104; y += 8) {
      const inset = Math.max(0, y - 60) * 0.7
      for (let dx = inset; dx < 200 - inset; dx += 20) box((dx / 20 + y / 8) & 1 ? '#a8583a' : '#b86a46', x + dx, HORIZON - y - 6, Math.min(20, 200 - inset - dx), 8)
    }
    box('#3a1c22', x + 28, HORIZON - 62, 144, 64)
    const t = calm ? 0 : Math.floor(s.frame / 6)
    for (let i = 0; i < 18; i++) {
      const h = 20 + Math.floor(hash(i + t * 13) * 9) * 4
      box('#e2562f', x + 28 + i * 8, HORIZON + 2 - h, 8, h)
      box('#ffb347', x + 28 + i * 8, HORIZON + 2 - h * 0.6, 8, h * 0.6)
    }
    for (const [i, who] of (['josephSlaveB', 'davidB', 'jacobB'] as const).entries()) sprite(who, x + 28 + i * 34, HORIZON - 46)
    box('#fff3c4', x + 136, HORIZON - 54, 28, 54)
    sprite('priestB', x + 130, HORIZON - 48)
  }

  function lions(s: State) {
    const { state } = watch(s)
    const near = LIONS.reduce((a, b) => Math.abs(b - s.dist - 60) < Math.abs(a - s.dist - 60) ? b : a)
    for (const at of LIONS) {
      const x = at + 150 - s.dist
      if (x < -70 || x > W) continue
      const up = s.mode === 'sneak' && at === near && state !== 'sleep'
      sprite(up ? 'lionAwake' : 'lionAsleep', x, HORIZON - 28)
      if (up) {
        const color = state === 'awake' ? '#ff6a4a' : '#ffe08a'
        box(color, x + 12, HORIZON - 60, 6, 16)
        box(color, x + 12, HORIZON - 40, 6, 6)
      } else for (let i = 0; i < 2; i++) {
        const rise = calm ? i * 10 : (s.frame * 0.25 + i * 12 + at) % 24
        const zx = x + 10 + rise * 0.6
        const zy = HORIZON - 34 - rise
        g.globalAlpha = 1 - rise / 26
        box('#b9a9d8', zx, zy, 8, 2)
        for (let k = 0; k < 3; k++) box('#b9a9d8', zx + 6 - k * 2, zy + 2 + k * 2, 2, 2)
        box('#b9a9d8', zx, zy + 8, 8, 2)
        g.globalAlpha = 1
      }
    }
  }

  function den(s: State) {
    const edge = Math.min(W + 40, DAYLIGHT + 170 - s.dist)
    if (edge < -40) return
    box('#2b2238', -10, view.top - 4, edge + 10, HORIZON - view.top + 4)
    for (let i = Math.floor((s.dist - 60) / 44); i * 44 < s.dist + edge - 30; i++) for (let row = 0; row < (HORIZON - view.top) / 30; row++) {
      const n = i * 9 + row
      box(hash(n) > 0.5 ? '#352a44' : '#30263e', i * 44 + (row & 1) * 20 - s.dist, HORIZON - 26 - row * 30 + hash(n) * 6, 34, 18)
    }
    for (let y = view.top - 4, i = 0; y < HORIZON; y += 8, i++) box('#5a4a5e', edge - 14 - Math.floor(hash(i) * 4) * 4, y, 18 + Math.floor(hash(i + 7) * 5) * 4, 8)
    ground(s.dist, '#4a3d4e', '#6d5c70', -10, edge)
    // Gottes Engel ist da.
    const x = 18320 + 150 - s.dist
    if (x > -60 && x < W) {
      for (let k = 0; k < 4; k++) {
        g.globalAlpha = 0.1
        box('#fff3c4', x - 50 + k * 12, 20 + k * 8, 124 - k * 24, HORIZON - 20 - k * 8)
      }
      g.globalAlpha = 1
      sprite('angel', x, 42 + (calm ? 0 : Math.round(Math.sin(s.frame * 0.04)) * 2))
    }
    lions(s)
  }

  /** Das offene Fenster: Mit jedem Tippen wird es Morgen, Mittag, Abend. */
  function room(s: State) {
    const sky = [NIGHT, DAWN, BLUE, DAWN][s.taps]
    box('#d8ac78', 0, view.top, W, HORIZON - view.top)
    for (let y = HORIZON - 16, row = 0; y > view.top - 16; y -= 16, row++) for (let x = -(row & 1) * 20; x < W; x += 40) box('#cc9e6a', x, y, 38, 14)
    box('#8d5a34', 262, 22, 176, 84)
    for (let i = 0; i < 4; i++) box(`rgb(${sky[i]})`, 270, 30 + i * 17, 160, 17)
    if (s.taps) box(s.taps === 3 ? '#ffcf6a' : '#fff3c4', [0, 290, 340, 394][s.taps], [0, 66, 38, 70][s.taps], 16, 16)
    for (let i = 0; i < 5; i++) box('#8c7a94', 280 + i * 30, 90 - (i % 3) * 4, 30, 8 + (i % 3) * 4)
    box('#a5703f', 256, 100, 188, 8)
    ground(0, '#a87a58', '#c99a70', -10, W + 10)
    for (let i = 0; i < s.taps; i++) box('#ffe08a', s.x + 2 + i * 14, s.y - 16, 8, 8)
    if (s.taps === ACTION_TAPS) box('#fff3c4', s.x - 2, s.y - 22, 44, 2)
  }

  function dark(alpha: number) {
    if (alpha <= 0) return
    g.globalAlpha = Math.min(1, alpha)
    box('#140e1e', -10, view.top - 4, W + 20, view.bottom - view.top + 8)
    g.globalAlpha = 1
  }

  return {
    pit: '#2f6f98',
    back(s) {
      if (s.mode === 'title') return room(s)
      const grief = 1 - clamp((s.dist - 1500) / 4000)
      const morning = clamp((s.dist - DEN) / 100) * (1 - clamp((s.dist - 20500) / 2000))
      const evening = clamp((s.dist - HOPE + 2500) / 2500)
      bands(BLUE.map((color, i) => mix(mixRGB(color, ASH[i], grief), DAWN[i], Math.max(morning, evening * 0.8))))
      clouds(s.dist, 0.8 - grief * 0.4)
      const land = (color: RGB) => mix(color, [150, 140, 130], grief * 0.7)
      hills(s.dist, 1, [land([204, 190, 146]), land([184, 172, 116])])
      if (s.dist < 3400) ruins(s)
      babylon(s)
      ground(s.dist, land([196, 166, 110]), land([228, 204, 150]), -10, W + 10)
      for (let i = Math.floor((s.dist - 60) / 390); i * 390 < s.dist + W; i++) if (i * 390 > BABYLON - 900) palm(i * 390 + hash(i) * 120 - s.dist, i)
      statue(s)
      furnace(s)
      if (!inDen(s)) return
      if (s.dist > DEN + 1000) sprite('davidKingB', DAYLIGHT + 430 - s.dist, HORIZON - 42)
      den(s)
    },
    platform(s, { x, w, y }) {
      if (s.pits.some(p => x > p.x - 4 && x < p.x + p.w)) {
        box('#8d8478', x + 4, y + 6, w - 8, view.bottom - y)
        box('#b8aea0', x, y, w, 8)
        return
      }
      box('#c99a68', x + 4, y + 6, w - 8, HORIZON - y)
      for (let dx = 10; dx < w - 20; dx += 28) box('#35608f', x + dx, y + 14, 16, 8)
      box('#e8c490', x, y, w, 8)
    },
    front(s) {
      const sneaking = s.mode === 'sneak' && !s.jumpHeld && !s.noteFrames
      const running = s.mode === 'run' || sneaking || (s.mode === 'end' && s.x < 480)
      const leg = running && Math.floor(s.frame / (sneaking ? 14 : 5)) % 2 ? 'A' : 'B'
      if (s.mode !== 'title' && s.dist < STATUE) {
        const behind = Math.max(0, s.dist - STATUE + 700) * 0.4
        for (const [i, who] of (['josephSlave', 'david', 'jacob'] as const).entries()) sprite(`${who}${leg}`, s.x - 34 - i * 34 - behind, follower(s, 34 + i * 34))
      }
      const f = s.mode === 'parting' ? s.modeFrame : 0
      const y = f > FALL ? Math.min(s.y, s.y - 200 + (f - FALL) * 4) : s.y
      if (!s.hurt || Math.floor(s.hurt / 5) % 2 === 0) sprite(`${s.dist > OLD ? 'danielOld' : 'daniel'}${leg}`, s.x, y)
      if (f) dark(1.3 - Math.abs(f - FALL) / 24)
    },
  }
}
