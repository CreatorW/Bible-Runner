import { DAMASCUS, HOUSE, LIGHT, MALTA, PRISON, ROME, SHIP } from '../chapters/paul.ts'
import { ACTION_TAPS, FORK_Y, GROUND, HERO_X, SERVE_BUSY, W, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'
import { guide } from './guide.ts'
import { sea } from './sea.ts'

const STORM: RGB[] = [[34, 38, 70], [50, 56, 92], [72, 78, 112], [104, 100, 126]]
const PEOPLE = ['womanB', 'manB', 'noomiB', 'builderB', 'esauB', 'danielB'] as const

export function paulScene(painter: Painter): Scene {
  const { g, calm, view, box, bands, stars, clouds, hills, city, tree, ground, sprite, rainfall } = painter
  const { water, lake } = sea(painter)
  const between = (s: State, from: number, to: number, fade: number) => clamp((s.dist - from) / fade) * (1 - clamp((s.dist - to) / fade))
  const storm = (s: State) => between(s, SHIP + 700, MALTA - 100, 900)
  const midnight = (s: State) => between(s, PRISON - 500, PRISON + 1000, 500)
  /** Drei Tage blind (Apg 9,9): Es bleibt dunkel, bis Hananias kommt. */
  const blind = (s: State) => s.mode === 'still' || s.dist < LIGHT ? 0 : clamp((s.dist - LIGHT) / 250) * (1 - clamp((s.dist - DAMASCUS) / 500))
  const sailing = (s: State) => s.dist >= SHIP && s.dist <= MALTA && !(s.dist === SHIP && s.mode === 'quiz')

  /** Das Licht vom Himmel */
  function light(s: State) {
    if (s.mode !== 'still') return
    const power = clamp(s.modeFrame / 30)
    const flicker = calm ? 0 : Math.floor(s.frame / 6) % 3 * 6
    for (const [half, alpha] of [[150, 0.22], [100, 0.3], [56, 0.45], [26, 0.7]]) {
      g.globalAlpha = alpha * power
      for (let y = view.top; y < HORIZON + 14; y += 12) {
        const wide = half * (0.45 + 0.55 * ((y - view.top) / (HORIZON - view.top))) + flicker
        box('#fffbe6', s.x + 22 - wide, y, wide * 2, 12)
      }
    }
    g.globalAlpha = 1
  }

  function packing(s: State) {
    const x = 246 - s.dist
    if (x < -90) return
    for (let i = s.taps; i < ACTION_TAPS; i++) sprite('letter', x + i * 26, HORIZON - 40)
    box('#8d5a34', x - 6, HORIZON - 18, 90, 6)
    box('#6d4430', x, HORIZON - 12, 6, 14)
    box('#6d4430', x + 72, HORIZON - 12, 6, 14)
    if (s.mode === 'title') sprite('simonB', s.x - 52, HORIZON - 42)
  }

  /** Griechische Tempel, dazwischen Häuser mit roten Dächern */
  function greece(s: State) {
    const scroll = s.dist * 0.5
    for (let i = Math.floor((scroll - 160) / 170); i * 170 < scroll + W; i++) {
      const at = i * 170 + hash(i) * 40
      if (at < (DAMASCUS + 900) * 0.5 + 300 || at > (SHIP - 200) * 0.5 + 100) continue
      const x = at - scroll
      if (i % 3 === 0) {
        box('#d8cdb8', x, HORIZON - 12, 130, 14)
        for (let k = 0; k < 6; k++) {
          box('#efe6d4', x + 8 + k * 21, HORIZON - 58, 9, 46)
          box('#cfc3ac', x + 14 + k * 21, HORIZON - 58, 3, 46)
        }
        box('#e6dcc8', x + 2, HORIZON - 66, 126, 8)
        for (let k = 0; k < 5; k++) box(k & 1 ? '#efe6d4' : '#dfd3bd', x + 6 + k * 12, HORIZON - 71 - k * 5, 118 - k * 24, 5)
      } else for (const [dx, h] of [[0, 40], [58, 30]]) {
        box('#e8d8bc', x + dx, HORIZON - h, 52, h + 2)
        for (let k = 0; k < 3; k++) box(k & 1 ? '#c96a48' : '#b85a3e', x + dx - 5 + k * 7, HORIZON - h - 4 - k * 5, 62 - k * 14, 6)
        box('#6d4a3c', x + dx + 12, HORIZON - h + 12, 9, 12)
      }
    }
  }

  /** Das Gefängnis in Philippi. Beim Erdbeben springen die Türen auf. */
  function prison(s: State) {
    const x = PRISON + 520 - s.dist
    if (x > W || x < -260) return
    const open = s.dist > PRISON + 330
    const shake = open && s.dist < PRISON + 700 && !calm ? (Math.floor(s.frame / 3) % 2) * 4 - 2 : 0
    box('#5f5a72', x + shake, HORIZON - 88, 230, 90)
    box('#767089', x - 6 + shake, HORIZON - 94, 242, 8)
    for (let i = 0; i < 16; i++) box('#524d64', x + shake + hash(i) * 205, HORIZON - 82 + hash(i + 20) * 76, 18, 3)
    for (const dx of [18, 128]) {
      box(open ? '#ffd98a' : '#231d38', x + dx + shake, HORIZON - 60, 80, 62)
      if (dx === 18) {
        // Ist die Tür offen, ist Paulus schon draußen.
        if (!open) sprite('paulB', x + dx + 6 + shake, HORIZON - 42)
        sprite('builderB', x + dx + 38 + shake, HORIZON - 42)
      } else sprite('romanB', x + dx + 22 + shake, HORIZON - 42)
      if (!open) for (let k = 0; k < 6; k++) box('#8d8a9c', x + dx + 4 + k * 14, HORIZON - 60, 4, 62)
    }
    if (!open) for (let i = 0; i < 3; i++) sprite('song', x + 30 + i * 26, HORIZON - 122 - (calm ? 0 : Math.round(Math.sin(s.frame * 0.06 + i) * 3) * 2))
  }

  function guests(s: State) {
    s.chapter.serve!.guests.forEach((at, i) => {
      const x = HERO_X + at - s.dist + 34
      if (x < -50 || x > W) return
      const told = s.fed[i]
      const child = i % 3 === 2
      const hop = told && !calm ? Math.abs(Math.round(Math.sin(s.frame * 0.14 + i) * 2)) * 2 : 0
      const y = HORIZON - (child ? 26 : 40) - hop
      sprite(child ? 'childB' : PEOPLE[i % 6], x, y)
      if (told) return sprite('heart', x + 2, y - 26)
      if (s.mode !== 'serve') return
      box('#181436', x, y - 26, 26, 22)
      box(Math.abs(at - s.dist) <= 32 ? '#ffe08a' : '#efe9dc', x + 2, y - 24, 22, 18)
      for (const [dx, dy, w, h] of [[8, -21, 8, 2], [14, -19, 2, 4], [11, -15, 4, 2], [11, -13, 2, 2], [11, -9, 2, 2]]) box('#4a3a86', x + dx, y + dy, w, h)
    })
  }

  /** Das Schiff. `x`, `y` ist der Platz von Paulus. */
  function ship(s: State, x: number, y: number, crew: boolean) {
    const torn = storm(s) > 0.5
    box('#6d4430', x - 54, y - 66, 6, 98)
    box('#6d4430', x - 92, y - 60, 84, 4)
    for (let i = 0; i < 6; i++) box(i & 1 ? '#e6dac0' : '#f3ead6', x - 88 + (torn ? (i % 3) * 3 : 0), y - 56 + i * 8, 76 - (torn ? (i * 7) % 13 : 0), 8)
    if (crew) {
      sprite('romanB', x - 38, y + 2)
      sprite('manB', x - 84, y + 2)
      sprite('simonB', x - 116, y + 2)
    }
    for (let k = 0; k < 7; k++) box(k < 2 ? '#c08048' : k & 1 ? '#8d5a34' : '#7d4e2e', x - 132 + k * 5, y + 26 + k * 4, 184 - k * 11, 4)
    box('#8d5a34', x + 46, y + 14, 8, 16)
    box('#8d5a34', x - 138, y + 8, 8, 22)
    box('#d9a441', x - 142, y + 4, 14, 6)
  }

  /** Vor Malta zerbricht das Schiff. Alle kommen an Land. */
  function wreck(s: State) {
    const x = HERO_X + MALTA - s.dist
    if (s.dist <= MALTA || x < -160) return
    for (let i = 0; i < 6; i++) box(i & 1 ? '#8d5a34' : '#7d4e2e', x - 130 + i * 30, HORIZON - 4 + hash(i) * 14, 34, 6)
    box('#6d4430', x - 70, HORIZON - 44, 6, 48)
    for (let i = 0; i < 4; i++) sprite((['romanB', 'manB', 'simonB', 'womanB'] as const)[i], x + 66 + i * 34, HORIZON - 42)
  }

  function rome(s: State) {
    const scroll = s.dist * 0.5
    const start = ROME * 0.5 + 480
    if (scroll + W < start) return
    // Wasserleitung auf hohen Bögen
    for (let i = Math.floor(scroll / 56); i * 56 < scroll + W; i++) {
      const x = i * 56 - scroll
      if (i * 56 < start) continue
      box('#d9c4a0', x, HORIZON - 104, 56, 14)
      box('#c4ab84', x, HORIZON - 90, 12, 92)
      box('#d9c4a0', x + 12, HORIZON - 90, 8, 10)
      box('#d9c4a0', x + 48, HORIZON - 90, 8, 10)
      box('#efe0c0', x, HORIZON - 108, 56, 4)
    }
    for (let i = Math.floor((scroll - 100) / 104); i * 104 < scroll + W; i++) {
      const x = i * 104 - scroll
      if (i * 104 < start + 30) continue
      const h = 40 + Math.floor(hash(i) * 3) * 8
      box('#ecd9b8', x, HORIZON - h, 88, h + 2)
      for (let k = 0; k < 4; k++) box(k & 1 ? '#cf6d4a' : '#b85a3e', x - 6 + k * 9, HORIZON - h - 4 - k * 5, 100 - k * 18, 6)
      for (let k = 0; k < 3; k++) box('#6d4a3c', x + 14 + k * 26, HORIZON - h + 14, 9, 13)
    }
  }

  /** Das gemietete Haus, in dem jeder Paulus besuchen darf */
  function house(s: State) {
    const x = HOUSE + 50 - s.dist
    if (x > W) return
    box('#d8bd92', x, HORIZON - 92, 370, 94)
    for (let k = 0; k < 4; k++) box(k & 1 ? '#cf6d4a' : '#b85a3e', x - 14 + k * 12, HORIZON - 96 - k * 5, 398 - k * 24, 6)
    box('#8a6a50', x + 14, HORIZON - 74, 342, 76)
    box('#f0c987', x + 14, HORIZON - 74, 342, 4)
    sprite('romanB', x + 20, HORIZON - 42)
    box('#6d4430', x + 226, HORIZON - 20, 60, 6)
    box('#6d4430', x + 232, HORIZON - 14, 5, 16)
    box('#6d4430', x + 274, HORIZON - 14, 5, 16)
    sprite('letter', x + 244, HORIZON - 40)
    for (let i = 0; i < 5; i++) sprite(i === 2 ? 'childB' : PEOPLE[i], x + 62 + i * 32, HORIZON - (i === 2 ? 26 : 42))
    sprite('childB', x + 306, HORIZON - 26)
  }

  return {
    pit: '#2f2a3e',
    back(s) {
      const rough = storm(s)
      const night = midnight(s)
      const dawn = between(s, MALTA - 200, ROME - 100, 500)
      bands(BLUE.map((color, i) => mix(mixRGB(mixRGB(color, NIGHT[i], night), DAWN[i], dawn * (1 - rough)), STORM[i], rough)))
      if (night > 0.7) stars(s.frame)
      clouds(s.dist, 0.85 - rough * 0.4 - night * 0.6)
      const sand = 1 - clamp((s.dist - DAMASCUS) / 700)
      const land = (color: RGB) => mix(mixRGB(color, [40, 40, 76], night * 0.75), [48, 54, 88], rough * 0.8)
      hills(s.dist, 1, [land(mixRGB([152, 178, 158], [222, 190, 140], sand)), land(mixRGB([112, 154, 108], [202, 162, 110], sand))])
      if (s.dist < DAMASCUS + 1200) city(s.dist * 0.5, 6300 * 0.5 + 300, 0, DAMASCUS * 0.5 + 300)
      if (s.dist > DAMASCUS && s.dist < SHIP + 600) greece(s)
      rome(s)
      if (night) {
        g.globalAlpha = night * 0.5
        box('#1c1546', 0, HORIZON - 104, W, 106)
        g.globalAlpha = 1
      }
      const coast = between(s, SHIP - 300, MALTA + 500, 500)
      if (coast) {
        g.globalAlpha = coast
        water(s, HORIZON - 40, HORIZON + 2, rough)
        g.globalAlpha = 1
      }
      const paved = clamp((s.dist - ROME) / 400)
      const soil = (dry: RGB, green: RGB, stone: RGB) => land(mixRGB(mixRGB(green, dry, sand), stone, paved))
      ground(s.dist, soil([216, 184, 128], [136, 170, 96], [198, 184, 164]), soil([240, 214, 162], [176, 206, 128], [226, 214, 196]), -10, W + 10)
      lake(s, SHIP, MALTA, rough)
      for (let i = Math.floor((s.dist - 60) / 380); i * 380 < s.dist + W; i++) {
        const at = i * 380 + hash(i) * 150
        if (at > DAMASCUS + 900 && at < SHIP - 100 && (at < PRISON + 400 || at > PRISON + 900)) tree(at - s.dist, 1, i)
      }
      packing(s)
      prison(s)
      guests(s)
      wreck(s)
      house(s)
      if (!sailing(s) && s.dist <= SHIP) ship(s, SHIP + HERO_X - s.dist, 92, false)
      const lost = blind(s)
      if (lost) {
        g.globalAlpha = lost * 0.72
        box('#0f0b1e', 0, view.top, W, view.bottom - view.top)
        g.globalAlpha = 1
      }
    },
    platform(s, { x, w, y }) {
      const dim = blind(s)
      if (y === FORK_Y) for (let dx = 16; dx < w; dx += 100) box(mix([150, 116, 84], [40, 32, 48], dim), x + dx, y + 4, 10, HORIZON - y - 2)
      else {
        box('#8f7f74', x + 4, y + 6, w - 8, HORIZON - y)
        for (let dx = 12; dx < w - 20; dx += 34) box('#7a6b62', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      }
      box(mix([214, 196, 164], [112, 100, 120], dim), x, y, w, 5)
    },
    front(s) {
      const aboard = sailing(s)
      const running = (s.mode === 'run' && !aboard) || s.mode === 'serve' || (s.mode === 'end' && s.x < 480)
      const frame = running && Math.floor(s.frame / (s.mode === 'serve' ? 10 : 5)) % 2 ? 'A' : 'B'
      const sway = aboard && !s.jumping && !calm ? Math.round(Math.sin(s.frame * 0.08) * storm(s) * 2) : 0
      if (s.dist >= LIGHT && s.dist < DAMASCUS) guide(s, (x, y, pose) => {
        g.globalAlpha = 0.16
        for (const r of [62, 42]) box('#ffd98a', x + 16 - r, y + 22 - r, r * 2, r * 2)
        g.globalAlpha = 1
        sprite(`simon${pose}`, x, y)
      })
      light(s)
      if (s.mode === 'still') {
        // Saulus liegt am Boden.
        g.save()
        g.translate(s.x + 44, GROUND - 14)
        g.rotate(Math.PI / 2)
        sprite('paulB', -18, -8)
        g.restore()
      } else if (!s.hurt || Math.floor(s.hurt / 5) % 2 === 0) sprite(`paul${frame}`, s.x, s.y + sway)
      if (s.mode === 'serve' && s.busy > SERVE_BUSY - 14) sprite('heart', s.x + 30 + (SERVE_BUSY - s.busy) * 2, s.y - 4 - (SERVE_BUSY - s.busy))
      if (aboard) ship(s, s.x, s.y + sway, true)
      rainfall(s.frame, storm(s))
    },
  }
}
