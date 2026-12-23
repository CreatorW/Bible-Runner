import { DANGER, FEAST, NIGHT as SLEEPLESS, THRONE } from '../chapters/esther.ts'
import { ACTION_TAPS, HERO_X, W, type State } from '../game.ts'
import { BLUE, DAWN, HORIZON, NIGHT, clamp, hash, mix, mixRGB, type Painter, type Scene } from '../paint.ts'

/** Der Palast vorn und der Thronsaal hinten, dazwischen liegt die Stadt. */
const HALLS: [from: number, to: number][] = [[-600, DANGER - 400], [15500, 22600]]

export function estherScene({ g, calm, view, box, bands, stars, moon, clouds, hills, tree, ground, sprite, city }: Painter): Scene {
  /** Säulenhalle mit weißen und blauen Tüchern (Est 1,6). */
  function hall(s: State, [from, to]: [number, number]) {
    const x0 = Math.max(-10, from - s.dist)
    const x1 = Math.min(W + 10, to - s.dist)
    if (x0 >= x1) return
    const late = clamp((s.dist - SLEEPLESS + 900) / 700) * (1 - clamp((s.dist - 21500) / 700))
    const shade = (r: number, gr: number, b: number) => mix([r, gr, b], [44, 38, 84], late * 0.55)
    box(shade(206, 170, 128), x0, view.top, x1 - x0, HORIZON - view.top)
    for (let y = HORIZON - 22, row = 0; y > view.top - 22; y -= 22, row++) for (let i = Math.floor((s.dist * 0.7 + x0) / 56); i * 56 < s.dist * 0.7 + x1; i++) {
      const x = i * 56 + (row & 1) * 28 - s.dist * 0.7
      if (x > x0 && x < x1 - 26) box(shade(194, 156, 116), x, y, 26, 3)
    }
    // Fries aus glasierten Ziegeln
    box(shade(48, 98, 142), x0, HORIZON - 16, x1 - x0, 14)
    for (let i = Math.floor((s.dist + x0) / 24); i * 24 < s.dist + x1; i++) {
      const x = i * 24 - s.dist
      if (x > x0 && x < x1 - 12) box(shade(233, 180, 76), x + 4, HORIZON - 12, 8, 6)
    }
    for (let i = Math.floor((s.dist - 60) / 190); i * 190 < s.dist + W; i++) {
      const x = i * 190 - s.dist
      if (x < x0 - 10 || x > x1 - 30) continue
      box(shade(232, 222, 206), x, view.top, 20, HORIZON - view.top)
      box(shade(190, 178, 164), x + 14, view.top, 6, HORIZON - view.top)
      box(shade(233, 180, 76), x - 4, HORIZON - 10, 28, 12)
      if (x + 210 > x1) continue
      // Zwischen zwei Säulen hängt ein Tuch durch.
      for (let k = 0; k < 17; k++) {
        const dip = Math.round(Math.sin((k / 16) * Math.PI) * 9) * 2
        box(i & 1 ? shade(61, 111, 168) : shade(239, 233, 220), x + 20 + k * 10, -14 + dip, 10, 16)
      }
    }
  }

  /** Die Stadt Susa: Bei Mordechais Trauer ist alles grau. */
  function streets(s: State) {
    city(s.dist * 0.5, (DANGER - 400) * 0.5 + 200, 0.2 + clamp((s.dist - 23000) / 2000) * 0.4, 15500 * 0.5 + 300)
    if (s.dist > 21000) city(s.dist * 0.5, 22600 * 0.5 + 200, 0.1)
    for (let i = Math.floor((s.dist - 60) / 300); i * 300 < s.dist + W; i++) {
      const at = i * 300 + hash(i) * 100
      const mourning = at > DANGER && at < 15300
      if (!mourning && at < 22900) continue
      g.globalAlpha = 0.7
      sprite((['womanB', 'manB', 'noomiB'] as const)[Math.abs(i) % 3], at - s.dist, HORIZON - 40 - (mourning || calm ? 0 : Math.max(0, Math.sin(s.frame * 0.15 + i)) * 6))
      g.globalAlpha = 1
    }
  }

  /** Der König auf dem Thron. Sein Zepter senkt sich, je länger Ester den Mut behält. */
  function throne(s: State) {
    const x = HERO_X + THRONE + 250 - s.dist
    if (x < -120 || x > W + 60) return
    box('#8c2f35', x - 40, HORIZON + 2, 160, 8)
    box('#c98a3a', x + 26, HORIZON - 78, 46, 80)
    box('#e9b44c', x + 22, HORIZON - 84, 54, 8)
    box('#8c2f35', x + 32, HORIZON - 70, 34, 60)
    box('#e9b44c', x + 6, HORIZON - 10, 70, 12)
    g.save()
    g.translate(x + 66, HORIZON - 56)
    g.scale(-1, 1)
    sprite('xerxesB', 0, 0)
    g.restore()
    const given = s.dist > THRONE ? 1 : s.mode === 'deed' ? s.progress : 0
    const reach = 10 + Math.round(given * 18) * 2
    box('#181436', x + 30 - reach, HORIZON - 32, reach + 4, 8)
    box('#ffd257', x + 32 - reach, HORIZON - 30, reach, 4)
    box('#181436', x + 20 - reach, HORIZON - 36, 16, 16)
    box('#ffd257', x + 22 - reach, HORIZON - 34, 12, 12)
    box('#d8433f', x + 26 - reach, HORIZON - 30, 4, 4)
  }

  function crowning(s: State) {
    if (s.mode !== 'title') return
    sprite('xerxesB', 250, 92)
    sprite('mordechaiB', 330, 92)
    if (s.taps < ACTION_TAPS) sprite('crown', s.x + 10, 30 + s.taps * 18)
  }

  return {
    pit: '#2f2434',
    back(s) {
      const late = clamp((s.dist - SLEEPLESS + 900) / 700) * (1 - clamp((s.dist - 21500) / 700))
      const sad = clamp((s.dist - DANGER) / 1200) * (1 - clamp((s.dist - 15000) / 800))
      bands(BLUE.map((color, i) => mix(mixRGB(mixRGB(color, DAWN[i], 0.35), [150, 140, 150], sad * 0.6), NIGHT[i], late)))
      if (late > 0.5) {
        stars(s.frame)
        moon(24)
      }
      clouds(s.dist, 0.8 - sad * 0.4)
      hills(s.dist, 1, [mix([206, 178, 138], [130, 124, 130], sad * 0.6), mix([188, 158, 112], [116, 108, 112], sad * 0.6)])
      streets(s)
      for (const part of HALLS) hall(s, part)
      ground(s.dist, mix([198, 164, 112], [140, 126, 116], sad * 0.6), mix([232, 204, 150], [176, 160, 146], sad * 0.6), -10, W + 10)
      for (let i = Math.floor((s.dist - 60) / 330); i * 330 < s.dist + W; i++) {
        const at = i * 330 + hash(i) * 100
        if (at > 23000 && at < FEAST + 800) tree(at - s.dist, 1, i)
      }
      crowning(s)
      throne(s)
    },
    front(s) {
      const running = s.mode === 'run' || (s.mode === 'end' && s.x < 480)
      if (s.hurt && Math.floor(s.hurt / 5) % 2) return
      sprite(`ester${running && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'}`, s.x, s.y)
    },
  }
}
