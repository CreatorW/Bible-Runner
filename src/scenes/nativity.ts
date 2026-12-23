import { CHOIR, GLORY, MANGER, TOWN } from '../chapters/nativity.ts'
import { ACTION_TAPS, FORK_W, FORK_Y, GROUND, HERO_X, W, type State } from '../game.ts'
import { HORIZON, NIGHT, clamp, hash, mix, type Painter, type RGB, type Scene } from '../paint.ts'

const GOLD: RGB[] = [[88, 72, 118], [150, 108, 128], [214, 160, 118], [250, 212, 140]]
/** So weit läuft der Freund mit der Laterne voraus. */
const AHEAD = 235

export function nativityScene({ g, calm, view, box, bands, stars, moon, hills, ground, sprite }: Painter): Scene {
  /** Der Glanz Gottes beim Engel und beim Chor (Lk 2,9.13) */
  const glory = (s: State) => {
    if (s.mode === 'parting') return clamp((s.modeFrame - 20) / 60)
    if (!s.seaOpen) return 0
    const angel = 1 - clamp((s.dist - GLORY - 900) / 900)
    const choir = clamp((s.dist - CHOIR + 300) / 400) * (1 - clamp((s.dist - 15300) / 500))
    return Math.max(angel, choir)
  }

  function glow(x: number, y: number, size: number, strength: number) {
    for (let i = 0; i < 4; i++) {
      const r = Math.round((size * (1 - i * 0.22)) / 4) * 4
      g.globalAlpha = strength * 0.13
      box('#ffd98a', x - r, y - r * 0.6, r * 2, r * 1.2)
      box('#ffd98a', x - r * 0.6, y - r, r * 1.2, r * 2)
    }
    g.globalAlpha = 1
  }

  function flock(s: State) {
    for (let i = 0; i < 40; i++) {
      const at = 340 + i * 230 + hash(i) * 130
      const x = at - s.dist * 0.6
      if (at > (TOWN - 900) * 0.6 || x < -30 || x > W) continue
      // Die Herde ruht weiter hinten am Hang, damit niemand sie für Hindernisse hält.
      g.globalAlpha = 0.6
      sprite('lamb', x, HORIZON - 34 - hash(i + 5) * 10)
      g.globalAlpha = 1
    }
  }

  function campfire(s: State) {
    const x = 290 - s.dist
    if (x < -60) return
    const t = calm ? 0 : Math.floor(s.frame / 7)
    const lit = s.taps / ACTION_TAPS
    if (lit) glow(x + 16, HORIZON - 10, 40 + lit * 70, lit)
    for (let i = 0; i < 3; i++) box('#6d4430', x + i * 8, HORIZON - 4 + (i & 1) * 2, 18, 5)
    for (let i = 0; i < 5; i++) {
      const h = Math.round((lit * (14 + hash(i + t * 9) * 22)) / 2) * 2
      box('#e2562f', x + 2 + i * 6, HORIZON - 4 - h, 6, h)
      box('#ffb347', x + 2 + i * 6, HORIZON - 4 - h * 0.6, 6, h * 0.6)
    }
    if (s.mode !== 'title') return
    sprite('masonB', x + 60, HORIZON - 42)
    sprite('childB', x + 96, HORIZON - 28)
  }

  function angels(s: State) {
    const light = glory(s)
    if (!light) return
    const bob = (i: number) => calm ? 0 : Math.round(Math.sin(s.frame * 0.04 + i) * 2) * 2
    g.globalAlpha = light
    if (s.dist < CHOIR - 1000) {
      const x = 390 - Math.max(0, s.dist - GLORY) * 0.12
      g.globalAlpha = 1
      glow(x + 12, 40, 110, light)
      g.globalAlpha = light
      sprite('angel', x - 12, 16 + bob(0), 2)
    } else for (let i = 0; i < 17; i++) {
      const x = 14 + i * 35 + (hash(i) - 0.5) * 14
      sprite('angel', x, 4 + (i % 3) * 24 + bob(i))
      if (!calm && (s.frame + i * 23) % 90 < 60) {
        const rise = (s.frame + i * 23) % 90
        box('#fff3c4', x + 26, 6 + (i % 3) * 24 - rise * 0.3, 2, 8)
        box('#fff3c4', x + 22, 12 + (i % 3) * 24 - rise * 0.3, 4, 4)
      }
    }
    g.globalAlpha = 1
  }

  function town(s: State) {
    const scroll = s.dist * 0.5
    const start = TOWN * 0.5 + 330
    const homes = (MANGER - 700) * 0.5
    for (const row of [1, 0]) for (let i = Math.floor((scroll - 100) / 90); i * 90 < scroll + W; i++) {
      const at = i * 90 + row * 44
      if (at < start || at > homes + 330) continue
      const x = at - scroll
      const h = 34 + row * 28 + Math.floor(hash(i + row * 30) * 4) * 6
      box(row ? '#4a4270' : '#5d5080', x, HORIZON - h, 80, h + 2)
      box(row ? '#3c3560' : '#4b4070', x + 62, HORIZON - h, 18, h + 2)
      box(row ? '#5e5588' : '#76679a', x - 2, HORIZON - h - 4, 84, 5)
      const warm = hash(i * 3 + row) > 0.45
      box(warm ? '#ffcf7a' : '#2b2448', x + 14, HORIZON - h + 12, 10, 12)
      if (!row) box('#2b2448', x + 38, HORIZON - 26, 14, 28)
    }
  }

  /** Maria, Josef und das Kind in der Krippe */
  function family(s: State) {
    const x = MANGER + 60 - s.dist
    if (x > W + 200) return
    glow(x + 120, HORIZON - 20, 150, 1)
    box('#6d4430', x, HORIZON - 96, 8, 98)
    box('#6d4430', x + 232, HORIZON - 96, 8, 98)
    for (let k = 0; k < 5; k++) box(k & 1 ? '#c98d4e' : '#a5703f', x - 14 + k * 26, HORIZON - 100 - k * 6, 268 - k * 52, 7)
    sprite('cow', x + 22, HORIZON - 22)
    sprite('mariaB', x + 60, HORIZON - 42)
    g.save()
    g.translate(x + 206, 0)
    g.scale(-1, 1)
    sprite('josefB', 0, HORIZON - 42)
    g.restore()
    sprite('crib', x + 100, HORIZON - 26)
    if (s.mode === 'end') for (const [i, who] of (['masonB', 'childB'] as const).entries()) sprite(who, x - 44 - i * 30, HORIZON - (i ? 28 : 42))
  }

  /** Der Freund wartet vor jeder Gabelung und nimmt den sicheren Weg. */
  function friend(s: State) {
    for (const { at, up } of s.chapter.forks!) {
      const waiting = at - 170 - s.dist
      const passed = Math.max(0, s.dist + AHEAD - at - FORK_W - 60)
      const x = Math.max(HERO_X + waiting, HERO_X + AHEAD + passed * 0.9)
      if (x > W + 20 || s.dist > at + FORK_W + 500) continue
      // Seine Strecke vor der Kante bestimmt den Sprung.
      const front = s.dist + x - HERO_X - at
      const rise = clamp((front + 90) / 90)
      const fall = clamp((front - FORK_W) / 70)
      const lift = GROUND - FORK_Y
      const y = up ? 92 - lift * rise * (1 - fall) - Math.sin(Math.PI * rise) * 26 * (rise < 1 ? 1 : 0) : 92
      const moving = x < HERO_X + waiting + 1 ? 'B' : Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
      const flicker = calm ? 0 : Math.floor(s.frame / 8) % 2 * 4
      glow(x + 34, y + 26, 74 + flicker, 1.3)
      sprite(`mason${s.mode === 'run' ? moving : 'B'}`, x, y)
      sprite('lantern', x + 24, y + 22)
    }
  }

  return {
    pit: '#120d26',
    back(s) {
      const light = glory(s)
      bands(NIGHT.map((color, i) => mix(color, GOLD[i], light)))
      stars(s.frame)
      if (light < 0.5) moon(16)
      const land = (color: RGB) => mix(color, [150, 132, 92], light * 0.6)
      hills(s.dist, 1, [land([58, 54, 100]), land([46, 48, 84])])
      if (s.dist > TOWN - 1500) town(s)
      ground(s.dist, land([50, 66, 72]), land([92, 116, 104]), -10, W + 10)
      flock(s)
      campfire(s)
      family(s)
      angels(s)
    },
    platform(s, { x, w, y }) {
      const high = y !== FORK_Y
      const body = s.dist > TOWN ? '#5d5080' : '#5a5468'
      if (high) box(body, x + 4, y + 6, w - 8, HORIZON - y)
      else for (let dx = 16; dx < w; dx += 100) box('#4a4258', x + dx, y + 4, 10, HORIZON - y - 2)
      if (high) for (let dx = 12; dx < w - 20; dx += 34) box('#4a4266', x + dx, y + 14 + (dx % 3) * 6, 18, 2)
      box('#8f88a8', x, y, w, 4)
    },
    front(s) {
      const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
      const frame = running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
      friend(s)
      if (!s.hurt || Math.floor(s.hurt / 5) % 2 === 0) sprite(`shepherd${frame}`, s.x, s.y)
    },
  }
}
