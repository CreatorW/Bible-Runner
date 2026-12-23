import { BUILD, FEAST, FINISHED, WALL } from '../chapters/nehemiah.ts'
import { GAP_STONES, HERO_X, STONE, W, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type RGB, type Scene } from '../paint.ts'

export function nehemiahScene({ g, calm, view, box, bands, stars, moon, clouds, hills, ground, sprite, city }: Painter): Scene {
  const night = (s: State) => clamp((s.dist - 5300) / 600) * (1 - clamp((s.dist - BUILD + 500) / 600))
  const evening = (s: State) => clamp((s.dist - 22500) / 3000)

  /** Festsaal des Perserkönigs mit dem Becher */
  function palace(s: State) {
    box('#a84f42', 0, view.top, W, HORIZON - view.top)
    for (let y = HORIZON - 30; y > view.top; y -= 40) box('#9a443a', 0, y, W, 4)
    for (let i = 0; i < 6; i++) {
      const x = 20 + i * 112
      box('#e8d3a6', x, view.top, 22, HORIZON - view.top)
      box('#cdb283', x + 14, view.top, 8, HORIZON - view.top)
      box('#e9b44c', x - 6, HORIZON - 10, 34, 12)
      box('#e9b44c', x - 6, 18, 34, 8)
    }
    ground(0, '#6e8a94', '#a8c4c8', -10, W + 10)
    // Der König auf dem Thron
    box('#8d5a34', 420, HORIZON - 66, 10, 68)
    box('#e9b44c', 416, HORIZON - 72, 18, 8)
    box('#8d5a34', 386, HORIZON - 16, 44, 18)
    g.save()
    g.translate(844 - 24, 0)
    g.scale(-1, 1)
    sprite('davidKingB', 400, HORIZON - 54)
    g.restore()
    // Der Becher füllt sich.
    box('#8d5a34', 256, HORIZON - 26, 70, 6)
    box('#6d4430', 262, HORIZON - 20, 6, 22)
    box('#6d4430', 314, HORIZON - 20, 6, 22)
    for (const [k, w] of [38, 38, 34, 30, 22, 12].entries()) {
      box('#e9b44c', 291 - w / 2, HORIZON - 72 + k * 6, w, 6)
      if (k < 5) box(k >= 5 - s.taps * 2 + 1 ? '#a8324a' : '#6b4a2a', 291 - w / 2 + 4, HORIZON - 72 + k * 6, w - 8, 6)
    }
    box('#d9a441', 288, HORIZON - 38, 6, 10)
    box('#e9b44c', 278, HORIZON - 30, 26, 4)
  }

  /** Quadersteine von `x0` bis `x1`, die Oberkante ist der Weg. */
  function masonry(s: State, x0: number, x1: number, light: boolean) {
    const from = Math.max(-10, x0)
    if (x1 <= from) return
    const dark = night(s)
    const c = (color: RGB) => mix(color, [70, 66, 104], dark * 0.6)
    box(c(light ? [226, 206, 164] : [206, 180, 138]), from, HORIZON, x1 - from, view.bottom - HORIZON + 4)
    for (let row = 0, y = HORIZON + 14; y < view.bottom; row++, y += 14) {
      box(c([170, 142, 104]), from, y, x1 - from, 2)
      for (let i = Math.floor((s.dist + from) / 40); i * 40 < s.dist + x1; i++) {
        const x = i * 40 + (row & 1) * 20 - s.dist
        if (x > from && x < x1 - 2) box(c([170, 142, 104]), x, y - 14, 2, 14)
      }
    }
    box(c([244, 226, 184]), from, HORIZON, x1 - from, 3)
  }

  /** Die gelegten Steine. Der neueste fällt gerade an seinen Platz. */
  function laid(s: State) {
    s.chapter.gaps!.forEach((at, i) => {
      const x = HERO_X + at - s.dist
      if (x > W || x < -GAP_STONES * STONE) return
      for (let k = 0; k < s.laid[i]; k++) {
        const drop = k === s.laid[i] - 1 ? s.laying * 14 : 0
        const left = x + k * STONE
        box('#e9d6ac', left, HORIZON - drop, STONE, 40)
        box('#fff1cc', left, HORIZON - drop, STONE, 3)
        box('#b89a6c', left + STONE - 2, HORIZON - drop, 2, 40)
        box('#b89a6c', left, HORIZON + 38 - drop, STONE, 2)
        box('#8f7a68', left, HORIZON + 40, STONE, view.bottom - HORIZON)
      }
    })
  }

  /** Überall auf der Mauer wird gebaut, später gefeiert. */
  function crowd(s: State) {
    for (let i = Math.floor((s.dist - 60) / 340); i * 340 < s.dist + W; i++) {
      const at = i * 340 + hash(i) * 120
      if (at < BUILD + 300 || at > FEAST + 500) continue
      const x = at - s.dist
      // Über einer Lücke und vor Esras Kanzel steht niemand.
      if (s.pits.some(p => x + 60 > p.x && x < p.x + p.w) || Math.abs(at - 20500) < 110) continue
      const party = at > FINISHED + 500
      const hop = calm ? 0 : Math.abs(Math.round(Math.sin(s.frame * 0.1 + i) * (party ? 4 : 1))) * 2
      sprite((['masonB', 'womanB', 'builderB'] as const)[((i % 3) + 3) % 3], x, HORIZON - 44 - hop)
      if (party) {
        sprite('childB', x + 34, HORIZON - 30 - (hop ? 0 : 4))
        continue
      }
      box('#a89a86', x + 36, HORIZON - 12, 18, 12)
      box('#c9bca6', x + 36, HORIZON - 12, 18, 3)
      box('#a89a86', x + 42, HORIZON - 22, 16, 10)
    }
    // Die Spötter stehen draußen und lachen.
    const x = 10150 - s.dist
    if (x > -80 && x < W) for (const [i, who] of (['esauB', 'josephLordB'] as const).entries()) sprite(who, x + i * 34, HORIZON - 42 - (calm ? 0 : Math.abs(Math.round(Math.sin(s.frame * 0.2 + i) * 2)) * 2))
  }

  /** Esra auf der Kanzel aus Holz (Neh 8,4) */
  function pulpit(s: State) {
    const x = 20480 - s.dist
    if (x < -90 || x > W) return
    box('#8d5a34', x, HORIZON - 34, 70, 36)
    box('#b0713f', x - 4, HORIZON - 38, 78, 6)
    for (let i = 0; i < 3; i++) box('#6d4430', x + 10 + i * 22, HORIZON - 30, 4, 32)
    sprite('priestB', x + 10, HORIZON - 84)
    box('#f4e6c0', x + 46, HORIZON - 66, 20, 12)
    box('#8d5a34', x + 44, HORIZON - 68, 4, 16)
    box('#8d5a34', x + 64, HORIZON - 68, 4, 16)
  }

  return {
    pit: '#2e2638',
    back(s) {
      if (s.mode === 'title') return palace(s)
      const dark = night(s)
      const late = evening(s)
      bands(BLUE.map((color, i) => mix(mixRGB(color, DAWN[i], late * 0.85), NIGHT[i], dark)))
      if (dark > 0.5) {
        stars(s.frame)
        moon(20)
      }
      clouds(s.dist, 0.85 * (1 - dark))
      const land = (color: RGB) => mix(color, [62, 58, 98], dark * 0.65)
      hills(s.dist, 1, [land([196, 192, 142]), land([170, 174, 108])])
      if (dark < 0.5) city(s.dist * 0.4, WALL * 0.4 + 400, late * 0.4)
      const start = WALL + 150 - s.dist
      ground(s.dist, land([198, 170, 110]), land([230, 208, 150]), -10, Math.min(W + 10, start))
      masonry(s, start, W + 10, false)
      laid(s)
      crowd(s)
      pulpit(s)
    },
    platform(s, { x, w, y }) {
      const inPit = s.pits.some(p => x > p.x && x < p.x + p.w)
      box('#c2a478', x + 4, y + 6, w - 8, (inPit ? view.bottom : HORIZON + 2) - y - 6)
      for (let dx = 12; dx < w - 20; dx += 34) box('#a5875e', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      box('#f0dcb0', x, y, w, 8)
      for (let dx = 0; dx < w - 8; dx += 22) box('#d8bc8c', x + dx, y + 8, 12, 4)
    },
    front(s) {
      const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
      const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
      if (s.hurt && Math.floor(s.hurt / 5) % 2) return
      // Die Steine trägt er auf dem Rücken.
      for (let i = 0; i < Math.min(6, s.stones); i++) {
        box('#8f7a68', s.x - 8 - (i & 1) * 2, s.y + 32 - i * 7, 14, 7)
        box('#e9d6ac', s.x - 8 - (i & 1) * 2, s.y + 32 - i * 7, 14, 5)
      }
      sprite(`nehemiah${frame}`, s.x, s.y)
    },
  }
}
