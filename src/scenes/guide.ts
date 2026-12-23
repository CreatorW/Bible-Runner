import { FORK_W, FORK_Y, GROUND, HERO_X, W, type State } from '../game.ts'
import { clamp } from '../paint.ts'

/** So weit läuft der Wegweiser voraus. */
const AHEAD = 235

/** Der Wegweiser wartet vor jeder Gabelung und nimmt den freien Weg. */
export function guide(s: State, draw: (x: number, y: number, pose: 'A' | 'B') => void) {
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
    const moving = x > HERO_X + waiting + 1 && Math.floor(s.frame / 5) % 2 ? 'A' : 'B'
    draw(x, y, s.mode === 'run' ? moving : 'B')
  }
}
